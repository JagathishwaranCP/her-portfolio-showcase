export type ResumeLinks = {
  previewUrl: string;
  downloadUrl: string;
  external: boolean;
};

export function getResumeLinks(source: string): ResumeLinks | null {
  const value = source.trim();
  if (!value) return null;

  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) {
    return { previewUrl: value, downloadUrl: value, external: false };
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const resourceKey = url.searchParams.get("resourcekey");
  const withResourceKey = (target: string) => {
    const result = new URL(target);
    if (resourceKey) result.searchParams.set("resourcekey", resourceKey);
    return result.toString();
  };

  if (url.hostname === "drive.google.com") {
    const pathMatch = url.pathname.match(
      /^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/,
    );
    const queryId =
      url.pathname === "/open" || url.pathname === "/uc" ? url.searchParams.get("id") : null;
    const id = pathMatch?.[1] ?? queryId;
    if (!id || !/^[\w-]+$/.test(id)) return null;

    return {
      previewUrl: withResourceKey(`https://drive.google.com/file/d/${id}/preview`),
      downloadUrl: withResourceKey(
        `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`,
      ),
      external: true,
    };
  }

  if (url.hostname === "docs.google.com") {
    const match = url.pathname.match(
      /^\/document\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/,
    );
    if (!match) return null;
    const base = `https://docs.google.com/document/d/${match[1]}`;
    return {
      previewUrl: withResourceKey(`${base}/preview`),
      downloadUrl: withResourceKey(`${base}/export?format=pdf`),
      external: true,
    };
  }

  return null;
}

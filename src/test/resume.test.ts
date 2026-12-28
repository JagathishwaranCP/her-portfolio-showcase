import { describe, expect, it } from "vitest";

import { getResumeLinks } from "@/lib/resume";

describe("Resume links", () => {
  it.each([
    "https://drive.google.com/file/d/abc_123-XYZ/view?usp=sharing",
    "https://drive.google.com/file/u/0/d/abc_123-XYZ/view",
    "https://drive.google.com/open?id=abc_123-XYZ",
    "https://drive.google.com/uc?export=download&id=abc_123-XYZ",
  ])("creates preview and download links from %s", (source) => {
    expect(getResumeLinks(source)).toEqual({
      previewUrl: "https://drive.google.com/file/d/abc_123-XYZ/preview",
      downloadUrl: "https://drive.google.com/uc?export=download&id=abc_123-XYZ",
      external: true,
    });
  });

  it("supports Google Docs and preserves resource keys", () => {
    expect(
      getResumeLinks("https://docs.google.com/document/d/doc123/edit?resourcekey=key123"),
    ).toEqual({
      previewUrl: "https://docs.google.com/document/d/doc123/preview?resourcekey=key123",
      downloadUrl: "https://docs.google.com/document/d/doc123/export?format=pdf&resourcekey=key123",
      external: true,
    });
  });

  it("supports a local PDF", () => {
    expect(getResumeLinks("/resume.pdf")).toEqual({
      previewUrl: "/resume.pdf",
      downloadUrl: "/resume.pdf",
      external: false,
    });
  });

  it.each(["", "invalid", "javascript:alert(1)", "//example.com/a.pdf", "https://example.com/a"])(
    "returns no links for %s",
    (source) => {
      expect(getResumeLinks(source)).toBeNull();
    },
  );
});

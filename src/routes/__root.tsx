import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Kiruba Nagini — Educator & Course Creator" },
      { name: "description", content: "The professional website of Kiruba Nagini: profile, expertise, courses, achievements and contact." },
      { name: "author", content: "Kiruba Nagini" },
      { property: "og:title", content: "Kiruba Nagini — Educator & Course Creator" },
      { property: "og:description", content: "The professional website of Kiruba Nagini: profile, expertise, courses, achievements and contact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const refreshHomeScript = `(function () {
  var navigation = performance.getEntriesByType("navigation")[0];
  var key = "tsr-scroll-restoration-v1_3";
  var flag = "portfolio-refresh-home";
  var redirected = false;
  try {
    redirected = sessionStorage.getItem(flag) === "1";
    sessionStorage.removeItem(flag);
  } catch (e) {}

  if (!redirected && (!navigation || navigation.type !== "reload")) return;
  // Keep the administration page available when an administrator refreshes it.
  if (location.pathname === "/admin" || location.pathname === "/admin/") return;

  function clearScroll() {
    try { sessionStorage.removeItem(key); } catch (e) {}
  }
  clearScroll();
  history.scrollRestoration = "manual";

  if (location.pathname !== "/") {
    try { sessionStorage.setItem(flag, "1"); } catch (e) {}
    window.addEventListener("pagehide", function () {
      clearScroll();
      history.scrollRestoration = "manual";
    });
    location.replace("/");
    return;
  }

  if (location.hash || location.search) {
    history.replaceState(history.state, "", "/");
  }

  var active = true;
  var interactions = ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"];
  function toTop() {
    if (active) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  function stop() {
    active = false;
    interactions.forEach(function (event) {
      window.removeEventListener(event, stop, true);
    });
    window.removeEventListener("load", onLoad);
    document.removeEventListener("DOMContentLoaded", toTop);
  }
  function onLoad() {
    toTop();
    requestAnimationFrame(function () { requestAnimationFrame(toTop); });
    window.setTimeout(function () {
      toTop();
      stop();
    }, 500);
  }

  interactions.forEach(function (event) {
    window.addEventListener(event, stop, { capture: true, passive: true });
  });
  document.addEventListener("DOMContentLoaded", toTop);
  window.addEventListener("load", onLoad);
})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: refreshHomeScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

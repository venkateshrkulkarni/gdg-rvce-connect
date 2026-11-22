import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import { IntroSplash } from "@/components/site/IntroSplash";
import { PageTransition } from "@/components/site/PageTransition";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SkyBackdrop } from "@/components/site/SkyBackdrop";
import { THEME_SCRIPT } from "@/components/site/ThemeToggle";
import { GdgLogo } from "@/components/site/GdgLogo";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <GdgLogo className="mx-auto h-14" title="" />
        <h1 className="mt-6 font-display text-7xl font-extrabold tracking-tight text-foreground">
          404
        </h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          $ cd this-page → <span className="text-g-red-ink">No such file or directory</span>
        </p>
        <p className="hand mt-3 text-2xl">Garuda looked everywhere. It isn't here.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-primary px-5 py-2 text-sm font-bold text-primary-foreground shadow-[var(--shadow-hard-sm)] transition-transform hover:-translate-y-0.5"
          >
            Take me home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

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
      { title: "GDG on Campus RVCE" },
      {
        name: "description",
        content:
          "GDG on Campus RV College of Engineering, Bengaluru: a student developer community.",
      },
      { name: "author", content: "GDG on Campus RVCE" },
      { property: "og:title", content: "GDG on Campus RVCE" },
      {
        property: "og:description",
        content: "Student developer community at RV College of Engineering, Bengaluru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#fbf8f1" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Caveat:wght@500..700&family=JetBrains+Mono:wght@400..700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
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
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const first = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== first.current) navigated.current = true;

  return (
    <QueryClientProvider client={queryClient}>
      <SkyBackdrop />
      <IntroSplash />
      <SiteHeader />
      <PageTransition />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <main
        id="main"
        key={pathname}
        className={navigated.current ? "animate-[page-enter_0.5s_ease_0.42s_both]" : undefined}
      >
        <Outlet />
      </main>
    </QueryClientProvider>
  );
}

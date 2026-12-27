import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site-content";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiruba Nagini — Educator, Mentor & Course Creator" },
      {
        name: "description",
        content:
          "Meet Kiruba Nagini, an educator and mentor creating clear, practical YouTube courses for learners at every level.",
      },
      { property: "og:title", content: "Kiruba Nagini — Educator, Mentor & Course Creator" },
      {
        property: "og:description",
        content: "Profile of Kiruba Nagini: her teaching, courses and achievements.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-16 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:pt-28 md:pb-24">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {site.role}
          </p>
          <h1 className="mt-5 text-5xl leading-[1.05] font-medium text-balance text-foreground md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 font-display text-2xl text-foreground/80 italic">{site.tagline}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {site.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
              <Link to="/courses">
                View courses <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-base">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -top-4 -right-4 size-full rounded-3xl border border-gold/60" />
          <div className="bg-cover-gradient relative flex aspect-[4/5] flex-col justify-between rounded-3xl p-8 text-primary-foreground shadow-soft">
            <GraduationCap className="size-9 opacity-90" strokeWidth={1.5} />
            <div>
              <p className="font-display text-8xl leading-none font-medium">{site.initials}</p>
              <p className="mt-4 text-sm tracking-[0.18em] uppercase opacity-80">{site.name}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <dl className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
          {site.highlights.map((item) => (
            <div key={item.label}>
              <dt className="font-display text-3xl font-medium text-primary">{item.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:py-28">
        <h2 className="text-3xl font-medium text-foreground md:text-4xl">About her</h2>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link
            to="/expertise"
            className="inline-flex items-center gap-2 pt-2 text-base font-medium text-primary hover:underline"
          >
            See her expertise <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

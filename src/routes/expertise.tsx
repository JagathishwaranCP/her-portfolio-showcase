import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { expertise } from "@/lib/site-content";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: "Expertise — Kiruba Nagini" },
      {
        name: "description",
        content:
          "Kiruba Nagini's skills and areas of expertise: teaching, course creation, mentoring and communication.",
      },
      { property: "og:title", content: "Expertise — Kiruba Nagini" },
      {
        property: "og:description",
        content: "Skills and areas of expertise of educator Kiruba Nagini.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <>
      <PageIntro eyebrow="Expertise" title="Skills built through years of teaching.">
        The areas she works in every day, and the strengths she brings to every learner.
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-24 md:grid-cols-2">
        {expertise.map((area, index) => (
          <article
            key={area.title}
            className="rounded-2xl border border-border bg-card p-7 shadow-soft md:p-9"
          >
            <p className="font-display text-sm text-gold">0{index + 1}</p>
            <h2 className="mt-2 text-2xl font-medium text-foreground">{area.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{area.description}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {area.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  );
}

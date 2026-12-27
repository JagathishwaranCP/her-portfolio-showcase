import { createFileRoute } from "@tanstack/react-router";
import { Award, BadgeCheck } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { achievements, credentials } from "@/lib/site-content";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Kiruba Nagini" },
      {
        name: "description",
        content: "Achievements, credentials and recognition earned by educator Kiruba Nagini.",
      },
      { property: "og:title", content: "Achievements — Kiruba Nagini" },
      {
        property: "og:description",
        content: "Credentials and achievements of Kiruba Nagini.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <>
      <PageIntro eyebrow="Achievements" title="Milestones and credentials.">
        The work she is proud of and the qualifications behind her teaching.
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 md:grid-cols-2">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-medium text-foreground">
            <Award className="size-6 text-gold" strokeWidth={1.75} /> Achievements
          </h2>
          <ol className="mt-8 space-y-8 border-l border-border pl-7">
            {achievements.map((item) => (
              <li key={item.title} className="relative">
                <span className="absolute top-1.5 -left-[2.06rem] size-3 rounded-full border-2 border-background bg-primary" />
                <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-medium text-foreground">
            <BadgeCheck className="size-6 text-gold" strokeWidth={1.75} /> Credentials
          </h2>
          <ul className="mt-8 space-y-4">
            {credentials.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

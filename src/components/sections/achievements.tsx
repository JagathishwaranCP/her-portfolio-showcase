import { Award, BadgeCheck } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { achievements, credentials } from "@/lib/site-content";

export function AchievementsSection() {
  return (
    <>
      <PageIntro eyebrow="Achievements" title="Milestones and credentials.">
        The work she is proud of and the qualifications behind her teaching.
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-8 md:pb-10 md:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-medium text-foreground">
            <Award className="size-6 text-gold" strokeWidth={1.75} /> Achievements
          </h3>
          <ol className="mt-4 space-y-5 border-l border-border pl-7">
            {achievements.map((item) => (
              <li key={item.title} className="relative">
                <span className="absolute top-1.5 -left-[2.06rem] size-3 rounded-full border-2 border-background bg-primary" />
                <h4 className="text-lg font-medium text-foreground">{item.title}</h4>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-medium text-foreground">
            <BadgeCheck className="size-6 text-gold" strokeWidth={1.75} /> Credentials
          </h3>
          <ul className="mt-4 space-y-3">
            {credentials.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <h4 className="text-lg font-medium text-foreground">{item.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

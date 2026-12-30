import { Award, BadgeCheck, Mic } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { achievements, credentials, sectionContent } from "@/lib/site-content";

const partnership = credentials.find((item) => item.kind === "partnership");
const talks = credentials.filter((item) => item.kind === "talk");

export function AchievementsSection() {
  return (
    <>
      <PageIntro eyebrow="Achievements" title={sectionContent.achievementsTitle}>
        {sectionContent.achievements}
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-8 md:pb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-medium text-foreground">
            <Award className="size-6 text-gold" strokeWidth={1.75} /> {sectionContent.achievementsHeading}
          </h3>
          <ol className="experience-timeline mt-5 space-y-4">
            {achievements.map((item, index) => (
              <li
                key={item.title}
                className="experience-card relative rounded-2xl border border-border bg-card p-4 shadow-soft md:p-5"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="experience-dot" aria-hidden="true" />
                {item.year ? (
                  <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">{item.year}</p>
                ) : null}
                <h4 className="mt-1.5 text-lg font-medium text-foreground">{item.title}</h4>
                {item.detail && item.detail !== item.year ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-medium text-foreground">
              <BadgeCheck className="size-6 text-gold" strokeWidth={1.75} /> {sectionContent.credentialsHeading}
            </h3>
            {partnership ? (
              <article className="partnership-card mt-5 overflow-hidden rounded-3xl border border-gold/40 bg-card shadow-soft">
                <div className="credential-logo-frame bg-black">
                  <img
                    src={partnership.logoSrc}
                    alt={partnership.logoAlt}
                    className="partnership-logo credential-logo"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                    {sectionContent.partnershipHeading}
                  </p>
                  <h4 className="mt-2 text-xl font-medium text-balance text-foreground">{partnership.title}</h4>
                  {partnership.year ? (
                    <p className="mt-2 text-sm font-medium text-primary">{partnership.year}</p>
                  ) : null}
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {partnership.detail}
                    {partnership.linkUrl ? (
                      <>
                        {" "}
                        <a
                          href={partnership.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline underline-offset-4"
                        >
                          {partnership.linkLabel}
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>
              </article>
            ) : null}
          </div>
          <div>
            <h4 className="flex items-center gap-2 text-lg font-medium text-foreground">
              <Mic className="size-5 text-gold" strokeWidth={1.75} /> {sectionContent.talksHeading}
            </h4>
            <ul className="mt-4 grid gap-4">
              {talks.map((item, index) => (
                <li
                  key={item.title}
                  className="talk-card overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                  style={{ animationDelay: `${180 + index * 120}ms` }}
                >
                  <div className="credential-logo-frame bg-secondary/70">
                    <img
                      src={item.logoSrc}
                      alt={item.logoAlt}
                      className="talk-logo credential-logo"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">{item.venue}</p>
                    <h5 className="mt-2 text-lg font-medium text-balance text-foreground">{item.title}</h5>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

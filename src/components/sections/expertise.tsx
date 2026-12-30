import { ArrowRight } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { expertise, sectionContent, expertiseDetailsContent as text } from "@/lib/site-content";

export function ExpertiseSection() {
  return (
    <>
      <PageIntro eyebrow={sectionContent.expertiseEyebrow} title={sectionContent.expertiseTitle}>
        {sectionContent.expertise}
      </PageIntro>
      <section
        className="mx-auto max-w-6xl px-5 pb-8 md:pb-10"
        aria-label={sectionContent.expertiseListLabel}
      >
        <ol className="expertise-list">
          {expertise.map((area, index) => (
            <li
              key={area.slug}
              className="expertise-item"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <article className="expertise-card">
                <h3 className="text-2xl leading-snug font-medium text-foreground">
                  <a
                    href={`/expertise/${area.slug}`}
                    className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary"
                  >
                    {area.title}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{area.description}</p>
                <ul className="expertise-topic-list mt-4">
                  {area.skills.map((skill) => (
                    <li key={skill.slug}>
                      <a href={`/expertise/${skill.slug}`} className="expertise-topic-link">
                        <span className="expertise-topic-dot" aria-hidden="true" />
                        <span className="min-w-0 flex-1 leading-snug">{skill.title}</span>
                        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={`/expertise/${area.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  {text.view} <ArrowRight className="size-4" />
                </a>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

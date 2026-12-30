import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  findExpertiseTopic,
  resolveExpertiseTopics,
  expertiseDetailsContent as text,
  site,
} from "@/lib/site-content";

export const Route = createFileRoute("/expertise/$topic")({
  loader: ({ params }) => {
    const topic = findExpertiseTopic(params.topic);
    if (!topic) throw notFound();
    return topic;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.pageTitle} — ${site.name}`
          : `Expertise — ${site.name}`,
      },
      {
        name: "description",
        content: loaderData?.description ?? site.about[0],
      },
    ],
  }),
  component: ExpertiseTopicPage,
});

function ExpertiseTopicPage() {
  const topic = Route.useLoaderData();
  const relatedTopics =
    topic.kind === "skill"
      ? resolveExpertiseTopics(topic.skill.related)
      : topic.area.skills.map((skill) => ({ slug: skill.slug, title: skill.title }));

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:py-10">
      <a
        href="/#expertise"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary"
      >
        <ArrowLeft className="size-4" />
        {text.back}
      </a>
      <p className="mt-6 text-sm font-semibold tracking-[0.18em] text-primary uppercase">
        {topic.kind === "skill" ? topic.area.title : "Expertise & Training"}
      </p>
      {topic.kind === "skill" ? (
        <p className="mt-2 text-sm font-medium text-muted-foreground">{topic.title}</p>
      ) : null}
      <h1 className="mt-2 text-3xl font-medium text-balance text-foreground md:text-4xl">
        {topic.pageTitle}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{topic.introduction}</p>

      {topic.kind === "skill" ? (
        <section className="mt-8">
          <h2 className="text-xl font-medium text-foreground">{text.approach}</h2>
          <ol className="mt-3 space-y-3">
            {topic.skill.focus.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-medium text-primary">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="mt-8">
        <h2 className="text-xl font-medium text-foreground">
          {topic.kind === "skill" ? text.related : text.topics}
        </h2>
        <ul className="mt-3 grid gap-2">
          {relatedTopics.map((item) => (
            <li key={item.slug}>
              <a href={`/expertise/${item.slug}`} className="expertise-topic-link">
                <span className="expertise-topic-dot" aria-hidden="true" />
                <span className="min-w-0 flex-1 leading-snug">{item.title}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {topic.kind === "skill" ? (
        <section className="mt-8 rounded-2xl bg-secondary/60 p-5">
          <h2 className="font-medium text-foreground">{text.audience}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{topic.skill.audience}</p>
        </section>
      ) : null}

      <div className="mt-8">
        <Button asChild className="rounded-full">
          <a href="/#contact">
            {text.contact} <ArrowRight />
          </a>
        </Button>
      </div>
    </div>
  );
}

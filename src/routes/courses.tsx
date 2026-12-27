import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { courses, site, type Course } from "@/lib/site-content";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Kiruba Nagini" },
      {
        name: "description",
        content: "Free YouTube courses by Kiruba Nagini, from beginner foundations to advanced topics.",
      },
      { property: "og:title", content: "Courses — Kiruba Nagini" },
      {
        property: "og:description",
        content: "Browse the YouTube courses taught by Kiruba Nagini.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoursesPage,
});

function Thumbnail({ course, index }: { course: Course; index: number }) {
  if (course.youtubeId) {
    return (
      <img
        src={`https://i.ytimg.com/vi/${course.youtubeId}/hqdefault.jpg`}
        alt={`${course.title} video thumbnail`}
        loading={index < 3 ? "eager" : "lazy"}
        className="size-full object-cover"
      />
    );
  }
  return (
    <div className="bg-cover-gradient flex size-full flex-col justify-between p-5 text-primary-foreground">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-80">
        Course {String(index + 1).padStart(2, "0")}
      </p>
      <p className="pr-14 font-display text-2xl leading-tight font-medium text-balance">{course.title}</p>
    </div>
  );
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  const href = course.youtubeId
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(course.youtubeId)}`
    : site.youtubeUrl || undefined;

  const body = (
    <>
      <div className="relative aspect-video overflow-hidden">
        <Thumbnail course={course} index={index} />
        <span className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-background text-primary shadow-soft transition-transform group-hover:scale-110">
          <Play className="size-4 translate-x-px fill-current" />
        </span>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full bg-primary-soft px-2.5 py-1 text-accent-foreground">
            {course.level}
          </span>
          <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
            {course.lessons}
          </span>
        </div>
        <h2 className="mt-4 text-xl font-medium text-foreground">{course.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
      </div>
    </>
  );

  const className =
    "group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-colors hover:border-primary/40";

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <article className={className}>{body}</article>
  );
}

function CoursesPage() {
  return (
    <>
      <PageIntro eyebrow="Courses" title="Learn with her on YouTube.">
        Complete video courses, free to watch, organised so you always know what to learn next.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.title} course={course} index={index} />
          ))}
        </div>
        {site.youtubeUrl ? (
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
              <a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">
                Visit the YouTube channel
              </a>
            </Button>
          </div>
        ) : null}
      </section>
    </>
  );
}

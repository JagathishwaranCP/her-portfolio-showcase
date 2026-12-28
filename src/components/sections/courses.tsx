import { ExternalLink, GraduationCap, Play } from "lucide-react";
import { useState } from "react";

import { CourseThumbnail } from "@/components/course-thumbnail";
import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { courseVideoLink } from "@/lib/course-schema";
import {
  adminContent,
  coursesContent,
  courseVideoContent,
  site,
  type Course,
} from "@/lib/site-content";
import { getYouTubeVideo } from "@/lib/youtube";

function CourseCard({ course, index }: { course: Course; index: number }) {
  const video = getYouTubeVideo(course);
  const [unavailable, setUnavailable] = useState(false);
  const videos = [
    ...(video
      ? [{ title: courseVideoContent.firstVideo, youtubeUrl: courseVideoLink(course) }]
      : []),
    ...(course.additionalVideos ?? []),
  ];
  const playClassName =
    "block size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";
  const playContent = (
    <>
      <CourseThumbnail course={course} index={index} />
      <span className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-background text-primary shadow-soft transition-transform group-hover:scale-110">
        <Play className="size-4 translate-x-px fill-current" />
      </span>
    </>
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-colors hover:border-primary/40">
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-secondary">
        {video ? (
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${courseVideoContent.play} ${course.title} ${courseVideoContent.newTab}`}
            className={playClassName}
          >
            {playContent}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setUnavailable(true)}
            aria-label={`${courseVideoContent.play} ${course.title}`}
            className={playClassName}
          >
            {playContent}
          </button>
        )}
      </div>
      <div className="course-card-body flex flex-1 flex-col p-5">
        {(course.level || course.lessons) && (
          <div className="course-card-badges mb-3 flex flex-wrap content-start gap-2 text-xs font-medium">
            {course.level && (
              <span className="rounded-full bg-primary-soft px-2.5 py-1 text-accent-foreground">
                {course.level}
              </span>
            )}
            {course.lessons && (
              <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
                {course.lessons}
              </span>
            )}
          </div>
        )}
        <h3 className="text-xl font-medium break-words text-foreground">{course.title}</h3>
        <p className="course-card-description mt-2 text-sm leading-relaxed break-words whitespace-pre-line text-muted-foreground">
          {course.description}
        </p>
        {unavailable && !video && (
          <p role="status" className="course-card-unavailable mt-2 text-sm text-muted-foreground">
            {courseVideoContent.unavailable}
          </p>
        )}
        <div className="course-card-actions mt-auto pt-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full rounded-full">
                {courseVideoContent.open} ({videos.length})
              </Button>
            </DialogTrigger>
            <DialogContent fullscreen>
              <DialogHeader className="pr-6 text-left">
                <DialogTitle className="font-display text-2xl break-words">
                  {course.title}
                </DialogTitle>
                <DialogDescription>{course.description}</DialogDescription>
              </DialogHeader>
              <h4 className="text-lg font-medium">
                {courseVideoContent.videos} ({videos.length})
              </h4>
              {videos.length === 0 ? (
                <p className="text-sm text-muted-foreground">{courseVideoContent.noVideos}</p>
              ) : (
                <ol className="course-dialog-grid course-dialog-videos grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {videos.map((item, videoIndex) => {
                    const lesson: Course = {
                      title: item.title,
                      description: "",
                      level: "",
                      lessons: "",
                      youtubeUrl: item.youtubeUrl,
                    };
                    const link = getYouTubeVideo(lesson);
                    return (
                      <li key={`${item.youtubeUrl}-${videoIndex}`} className="min-w-0">
                        {link ? (
                          <a
                            href={link.watchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${courseVideoContent.play} ${item.title} ${courseVideoContent.newTab}`}
                            className="course-video-card group h-full overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-secondary">
                              <CourseThumbnail course={lesson} index={videoIndex} />
                              <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-background text-primary shadow-soft">
                                <Play className="size-4 fill-current" />
                              </span>
                            </div>
                            <div className="course-video-body flex min-w-0 flex-1 flex-col gap-2 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                                <span>
                                  {courseVideoContent.video} {videoIndex + 1}
                                </span>
                                {course.level && <span>{course.level}</span>}
                              </div>
                              <p className="text-base leading-snug font-medium break-words text-foreground">
                                {item.title}
                              </p>
                              <p className="text-sm break-words text-muted-foreground">
                                {course.title}
                              </p>
                              <p className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-primary">
                                {courseVideoContent.watch}{" "}
                                <ExternalLink className="size-3.5 shrink-0" />
                              </p>
                            </div>
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {item.title}: {courseVideoContent.unavailable}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </article>
  );
}

export function CoursesSection({ courses }: { courses: Course[] }) {
  return (
    <>
      <PageIntro eyebrow={coursesContent.eyebrow} title={coursesContent.title}>
        {coursesContent.description}
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 pb-8 md:pb-10">
        {courses.length === 0 && (
          <p className="text-muted-foreground">{adminContent.publicEmpty}</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((course, index) => (
            <CourseCard
              key={course.id ?? `${course.title}-${index}`}
              course={course}
              index={index}
            />
          ))}
        </div>
        {courses.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-full">
                  <GraduationCap />
                  {coursesContent.fullCourses} ({courses.length})
                </Button>
              </DialogTrigger>
              <DialogContent fullscreen>
                <DialogHeader className="pr-6 text-left">
                  <DialogTitle className="font-display text-2xl">
                    {coursesContent.listTitle}
                  </DialogTitle>
                  <DialogDescription>{coursesContent.listDescription}</DialogDescription>
                </DialogHeader>
                <div className="course-dialog-grid course-dialog-list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map((course, index) => (
                    <CourseCard
                      key={course.id ?? `${course.title}-${index}`}
                      course={course}
                      index={index}
                    />
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}
        {site.youtubeUrl ? (
          <div className="mt-6 text-center">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
              <a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">
                {coursesContent.channel}
              </a>
            </Button>
          </div>
        ) : null}
      </section>
    </>
  );
}

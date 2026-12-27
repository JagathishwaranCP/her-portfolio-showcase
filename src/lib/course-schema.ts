import { z } from "zod";

import { adminContent as t, type Course } from "./site-content";
import { getYouTubeVideo } from "./youtube";

const required = (max: number) => z.string().trim().min(1, t.required).max(max, t.tooLong);

export const courseSchema = z.object({
  title: required(200),
  description: required(3000),
  youtubeUrl: required(2000).refine(
    (value) =>
      Boolean(
        getYouTubeVideo({ title: "", description: "", level: "", lessons: "", youtubeUrl: value }),
      ),
    t.invalidYoutube,
  ),
  level: z.string().trim().max(100, t.tooLong),
  lessons: z.string().trim().max(100, t.tooLong),
  additionalVideos: z
    .array(
      z.object({
        title: required(200),
        youtubeUrl: required(2000).refine(
          (value) =>
            Boolean(
              getYouTubeVideo({
                title: "",
                description: "",
                level: "",
                lessons: "",
                youtubeUrl: value,
              }),
            ),
          t.invalidYoutube,
        ),
      }),
    )
    .max(100)
    .optional(),
});

export type CourseInput = z.infer<typeof courseSchema>;

export type StoredCourse = {
  id: string;
  title: string;
  description: string;
  level: string;
  lessons: string;
  youtubeId?: string;
  youtubeUrl?: string;
  additionalVideos?: { title: string; youtubeUrl: string }[] | undefined;
};

export function courseVideoLink(course: Course): string {
  return (
    course.youtubeUrl ||
    (course.youtubeId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(course.youtubeId)}`
      : "")
  );
}

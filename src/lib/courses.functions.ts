import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { courseSchema, type StoredCourse } from "./course-schema";
import { adminContent as t } from "./site-content";

type CourseResult =
  { ok: true; courses: StoredCourse[] } | { ok: false; error: string; unauthorized?: boolean };

export const getCourses = createServerFn({ method: "GET" }).handler(async () => {
  const server = await import("./courses.server");
  return server.readCourses();
});

export const getAdminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const server = await import("./courses.server");
  return server.adminStatus();
});

export const adminLogin = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        password: z.string().max(128),
        setup: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const server = await import("./courses.server");
    if (data.setup) {
      if (data.password.length < 8) return { ok: false as const, error: t.passwordLength };
      const result = await server.setupAdmin(data.password);
      if (result === "ok") return { ok: true as const };
      return {
        ok: false as const,
        error: result === "configured" ? t.alreadyConfigured : t.setupUnavailable,
      };
    }
    const result = await server.loginAdmin(data.password);
    if (result === "ok") return { ok: true as const };
    return {
      ok: false as const,
      error: result === "limited" ? t.tooManyAttempts : t.invalidPassword,
    };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const server = await import("./courses.server");
  server.logoutAdmin();
  return { ok: true as const };
});

export const saveAdminCourse = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z.object({ id: z.string().min(1).max(100).optional(), course: z.unknown() }).parse(data),
  )
  .handler(async ({ data }): Promise<CourseResult> => {
    const server = await import("./courses.server");
    if (!(await server.isAdmin())) return { ok: false, error: t.unauthorized, unauthorized: true };
    const parsed = courseSchema.safeParse(data.course);
    if (!parsed.success) return { ok: false, error: t.invalid };
    try {
      const list = await server.saveCourse(parsed.data, data.id);
      return list ? { ok: true, courses: list } : { ok: false, error: t.notFound };
    } catch (error) {
      console.error("Could not save course", error);
      return { ok: false, error: t.failure };
    }
  });

export const deleteAdminCourse = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({ id: z.string().min(1).max(100) }).parse(data))
  .handler(async ({ data }): Promise<CourseResult> => {
    const server = await import("./courses.server");
    if (!(await server.isAdmin())) return { ok: false, error: t.unauthorized, unauthorized: true };
    try {
      const list = await server.removeCourse(data.id);
      return list ? { ok: true, courses: list } : { ok: false, error: t.notFound };
    } catch (error) {
      console.error("Could not delete course", error);
      return { ok: false, error: t.failure };
    }
  });

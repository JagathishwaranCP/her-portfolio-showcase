import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { CourseThumbnail } from "@/components/course-thumbnail";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  adminLogin,
  adminLogout,
  deleteAdminCourse,
  getAdminStatus,
  getCourses,
  saveAdminCourse,
} from "@/lib/courses.functions";
import {
  courseSchema,
  courseVideoLink,
  type CourseInput,
  type StoredCourse,
} from "@/lib/course-schema";
import { adminContent as t } from "@/lib/site-content";
import { getYouTubeVideo } from "@/lib/youtube";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: t.metaTitle }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

const emptyCourse: CourseInput = {
  title: "",
  description: "",
  youtubeUrl: "",
  level: "",
  lessons: "",
};

type Status = { authenticated: boolean; configured: boolean; canSetup: boolean };

function AdminPage() {
  const statusFn = useServerFn(getAdminStatus);
  const loginFn = useServerFn(adminLogin);
  const logoutFn = useServerFn(adminLogout);
  const [status, setStatus] = useState<Status>();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    try {
      setStatus(await statusFn());
    } catch {
      setError(t.failure);
    }
  }

  useEffect(() => {
    let active = true;
    statusFn()
      .then((result) => {
        if (active) setStatus(result);
      })
      .catch(() => {
        if (active) setError(t.failure);
      });
    return () => {
      active = false;
    };
  }, [statusFn]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!status || busy) return;
    setError("");
    const setup = !status.configured;
    if (setup) {
      if (password.length < 8) {
        setError(t.passwordLength);
        return;
      }
      if (password !== confirmation) {
        setError(t.passwordMismatch);
        return;
      }
    }
    setBusy(true);
    try {
      const result = await loginFn({ data: { password, setup } });
      if (!result.ok) {
        setError(result.error);
      } else {
        setPassword("");
        setConfirmation("");
      }
      await refresh();
    } catch {
      setError(t.failure);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await logoutFn();
      await refresh();
    } catch {
      setError(t.failure);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-medium text-foreground md:text-4xl">{t.title}</h1>
          <p className="mt-2 text-muted-foreground">{t.description}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <a href="/#courses">{t.view}</a>
          </Button>
          {status?.authenticated && (
            <Button variant="outline" onClick={logout} disabled={busy}>
              {t.logout}
            </Button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {error}
        </p>
      )}

      {!status ? (
        !error && <p className="text-muted-foreground">{t.loading}</p>
      ) : status.authenticated ? (
        <CourseManager onUnauthorized={refresh} />
      ) : (
        <div className="max-w-md rounded-2xl border border-border bg-card p-5 shadow-soft md:p-6">
          {!status.configured && !status.canSetup ? (
            <p className="text-muted-foreground">{t.setupUnavailable}</p>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h2 className="text-xl font-medium">{status.configured ? t.login : t.setupTitle}</h2>
              <p className="text-sm text-muted-foreground">
                {status.configured ? t.loginDescription : t.setupDescription}
              </p>
              <div className="space-y-2">
                <Label htmlFor="admin-password">{t.password}</Label>
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete={status.configured ? "current-password" : "new-password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={status.configured ? undefined : 8}
                  maxLength={128}
                />
              </div>
              {!status.configured && (
                <div className="space-y-2">
                  <Label htmlFor="admin-confirm">{t.confirmPassword}</Label>
                  <Input
                    id="admin-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={confirmation}
                    onChange={(event) => setConfirmation(event.target.value)}
                    required
                    minLength={8}
                    maxLength={128}
                  />
                </div>
              )}
              <Button type="submit" disabled={busy}>
                {status.configured ? t.login : t.createPassword}
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

function CourseManager({ onUnauthorized }: { onUnauthorized: () => Promise<void> }) {
  const listFn = useServerFn(getCourses);
  const saveFn = useServerFn(saveAdminCourse);
  const deleteFn = useServerFn(deleteAdminCourse);
  const [list, setList] = useState<StoredCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<CourseInput>(emptyCourse);
  const [editing, setEditing] = useState<string>();
  const [deleting, setDeleting] = useState<string>();
  const [errors, setErrors] = useState<Partial<Record<keyof CourseInput, string>>>({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let active = true;
    listFn()
      .then((result) => {
        if (active) setList(result);
      })
      .catch(() => {
        if (active) setError(t.failure);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [listFn]);

  function update(field: Exclude<keyof CourseInput, "additionalVideos">, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function reset() {
    setForm(emptyCourse);
    setEditing(undefined);
    setErrors({});
  }

  async function handleResult(result: Awaited<ReturnType<typeof saveFn>>, message: string) {
    if (!result.ok) {
      setError(result.error);
      if (result.unauthorized) await onUnauthorized();
      return false;
    }
    setList(result.courses);
    setSuccess(message);
    return true;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    setSuccess("");
    const parsed = courseSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<keyof CourseInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof CourseInput;
        next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setBusy(true);
    try {
      const result = await saveFn({
        data: editing ? { id: editing, course: parsed.data } : { course: parsed.data },
      });
      if (await handleResult(result, t.saved)) reset();
    } catch {
      setError(t.failure);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const result = await deleteFn({ data: { id } });
      if (await handleResult(result, t.deleted)) {
        setDeleting(undefined);
        if (editing === id) reset();
      }
    } catch {
      setError(t.failure);
    } finally {
      setBusy(false);
    }
  }

  function edit(course: StoredCourse) {
    setEditing(course.id);
    setForm({
      title: course.title,
      description: course.description,
      youtubeUrl: courseVideoLink(course),
      level: course.level,
      lessons: course.lessons,
      additionalVideos: course.additionalVideos ?? [],
    });
    setErrors({});
    setError("");
    setSuccess("");
    formRef.current?.scrollIntoView({ block: "start" });
  }

  const preview = getYouTubeVideo({ ...form, youtubeUrl: form.youtubeUrl.trim() });

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-soft md:p-6"
      >
        <h2 className="text-xl font-medium">{editing ? t.editTitle : t.add}</h2>
        <fieldset disabled={busy} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course-title">{t.courseTitle}</Label>
            <Input
              id="course-title"
              value={form.title}
              maxLength={200}
              onChange={(e) => update("title", e.target.value)}
              aria-invalid={Boolean(errors.title)}
              required
            />
            <FieldError message={errors.title} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-youtube">{t.youtube}</Label>
            <Input
              id="course-youtube"
              type="url"
              value={form.youtubeUrl}
              maxLength={2000}
              placeholder={t.youtubePlaceholder}
              onChange={(e) => update("youtubeUrl", e.target.value)}
              aria-invalid={Boolean(errors.youtubeUrl)}
              required
            />
            <p className="text-xs text-muted-foreground">{t.youtubeHint}</p>
            <FieldError message={errors.youtubeUrl} />
            {preview?.thumbnailUrl && (
              <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-lg bg-secondary">
                <CourseThumbnail
                  course={{
                    title: "",
                    description: "",
                    level: "",
                    lessons: "",
                    youtubeUrl: preview.watchUrl,
                  }}
                  alt={t.preview}
                />
              </div>
            )}
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium">{t.additionalVideos}</p>
            {(form.additionalVideos ?? []).map((video, index) => (
              <div key={index} className="space-y-2 rounded-xl border border-border p-3">
                <Label htmlFor={`additional-title-${index}`}>{t.additionalVideoTitle}</Label>
                <Input
                  id={`additional-title-${index}`}
                  value={video.title}
                  maxLength={200}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      additionalVideos: (previous.additionalVideos ?? []).map((item, i) =>
                        i === index ? { ...item, title: e.target.value } : item,
                      ),
                    }))
                  }
                />
                <Label htmlFor={`additional-url-${index}`}>{t.additionalVideoUrl}</Label>
                <Input
                  id={`additional-url-${index}`}
                  type="url"
                  value={video.youtubeUrl}
                  maxLength={2000}
                  placeholder={t.youtubePlaceholder}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      additionalVideos: (previous.additionalVideos ?? []).map((item, i) =>
                        i === index ? { ...item, youtubeUrl: e.target.value } : item,
                      ),
                    }))
                  }
                />
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setForm((previous) => ({
                      ...previous,
                      additionalVideos: (previous.additionalVideos ?? []).filter(
                        (_, i) => i !== index,
                      ),
                    }));
                    setErrors((previous) => ({ ...previous, additionalVideos: "" }));
                  }}
                >
                  {t.removeVideo}
                </Button>
              </div>
            ))}
            <FieldError message={errors.additionalVideos} />
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={(form.additionalVideos ?? []).length >= 100}
              onClick={() =>
                setForm((previous) => ({
                  ...previous,
                  additionalVideos: [
                    ...(previous.additionalVideos ?? []),
                    { title: "", youtubeUrl: "" },
                  ],
                }))
              }
            >
              {t.addVideo}
            </Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-description">{t.courseDescription}</Label>
            <Textarea
              id="course-description"
              rows={5}
              value={form.description}
              maxLength={3000}
              onChange={(e) => update("description", e.target.value)}
              aria-invalid={Boolean(errors.description)}
              required
            />
            <FieldError message={errors.description} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="course-level">{t.level}</Label>
              <Input
                id="course-level"
                value={form.level}
                maxLength={100}
                placeholder={t.levelPlaceholder}
                onChange={(e) => update("level", e.target.value)}
              />
              <FieldError message={errors.level} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course-lessons">{t.lessons}</Label>
              <Input
                id="course-lessons"
                value={form.lessons}
                maxLength={100}
                placeholder={t.lessonsPlaceholder}
                onChange={(e) => update("lessons", e.target.value)}
              />
              <FieldError message={errors.lessons} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">{busy ? t.saving : editing ? t.save : t.add}</Button>
            {editing && (
              <Button type="button" variant="outline" onClick={reset}>
                {t.cancel}
              </Button>
            )}
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="text-sm text-primary">
            {success}
          </p>
        )}
      </form>

      <section className="space-y-3">
        <h2 className="text-xl font-medium">{t.manage}</h2>
        {loading ? (
          <p className="text-muted-foreground">{t.loading}</p>
        ) : list.length === 0 ? (
          <p className="text-muted-foreground">{t.empty}</p>
        ) : (
          <ul className="space-y-3">
            {list.map((course) => (
              <li
                key={course.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-soft"
              >
                <h3 className="text-lg font-medium break-words">{course.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm break-words text-muted-foreground">
                  {course.description}
                </p>
                <p className="mt-2 text-xs break-all text-muted-foreground">
                  {courseVideoLink(course) || t.noVideo}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" disabled={busy} onClick={() => edit(course)}>
                    {t.edit}
                  </Button>
                  {deleting === course.id ? (
                    <>
                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={busy}
                        onClick={() => remove(course.id)}
                      >
                        {t.confirmDelete}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() => setDeleting(undefined)}
                      >
                        {t.cancel}
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busy}
                      onClick={() => setDeleting(course.id)}
                    >
                      {t.delete}
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function FieldError({ message }: { message: string | undefined }) {
  return message ? <p className="text-sm text-destructive">{message}</p> : null;
}

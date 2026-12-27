import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kiruba Nagini" },
      {
        name: "description",
        content: "Send a message to Kiruba Nagini about courses, mentoring or collaborations.",
      },
      { property: "og:title", content: "Contact — Kiruba Nagini" },
      { property: "og:description", content: "Get in touch with Kiruba Nagini." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function ContactPage() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => setFailed(!result.ok),
    onError: () => setFailed(true),
  });
  const sent = mutation.isSuccess && mutation.data.ok;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      subject: String(form.get("subject") ?? ""),
      message: String(form.get("message") ?? ""),
      trap: String(form.get("website") ?? ""),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate({ data: parsed.data });
  }

  return (
    <>
      <PageIntro eyebrow="Contact" title="Let's start a conversation.">
        Questions about a course, mentoring or working together? Send a message below.
      </PageIntro>
      <section className="mx-auto max-w-2xl px-5 pb-24 md:mx-0 md:ml-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
        {sent ? (
          <div
            role="status"
            className="rounded-2xl border border-border bg-card p-9 text-center shadow-soft"
          >
            <CheckCircle2 className="mx-auto size-10 text-primary" strokeWidth={1.5} />
            <h2 className="mt-4 text-2xl font-medium text-foreground">Message sent</h2>
            <p className="mt-2 text-muted-foreground">Thank you for writing. Your message has been received.</p>
            <Button variant="outline" className="mt-6 rounded-full" onClick={() => mutation.reset()}>
              Send another message
            </Button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft md:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name}>
                <Input id="name" name="name" autoComplete="name" maxLength={100} className="h-11" />
              </Field>
              <Field id="email" label="Email address" error={errors.email}>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  className="h-11"
                />
              </Field>
            </div>
            <Field id="subject" label="Subject (optional)" error={errors.subject}>
              <Input id="subject" name="subject" maxLength={150} className="h-11" />
            </Field>
            <Field id="message" label="Message" error={errors.message}>
              <Textarea id="message" name="message" rows={6} maxLength={2000} />
            </Field>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {failed ? (
              <p role="alert" className="text-sm text-destructive">
                Your message could not be sent. Please try again.
              </p>
            ) : null}
            <Button
              type="submit"
              size="lg"
              disabled={mutation.isPending}
              className="h-12 rounded-full px-7 text-base"
            >
              {mutation.isPending ? "Sending…" : "Send message"} <Send />
            </Button>
          </form>
        )}
      </section>
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

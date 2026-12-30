import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { contactContent } from "@/lib/site-content";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const contactIcons = {
  mail: Mail,
  contact: Phone,
  location: MapPin,
  linkedin: Linkedin,
} as const;

export function ContactSection() {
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
    <div className="mx-auto grid max-w-6xl px-5 py-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-10 md:py-10">
      <div>
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">Contact</p>
        <h2 className="mt-2 text-3xl font-medium text-balance text-foreground md:text-4xl">
          Let's start a conversation.
        </h2>
        <ul className="mt-6 flex flex-wrap gap-4" aria-label={contactContent.detailsTitle}>
          {contactContent.items.map((item) => {
            const Icon = contactIcons[item.id];
            const isLocation = item.id === "location";
            const external = item.href.startsWith("http");
            const body = (
              <>
                <span className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
                {isLocation ? (
                  <span className="text-xs leading-snug text-muted-foreground">{item.value}</span>
                ) : null}
              </>
            );
            return (
              <li key={item.id}>
                {isLocation ? (
                  <p className="flex w-[7.5rem] flex-col items-center gap-2 rounded-2xl text-center">
                    {body}
                  </p>
                ) : (
                  <a
                    href={item.href}
                    aria-label={item.redirectLabel}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex w-[4.75rem] flex-col items-center gap-2 rounded-2xl text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <section id="contact-form" className="mt-5 md:mt-0">
        {sent ? (
          <div
            role="status"
            className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
          >
            <CheckCircle2 className="mx-auto size-10 text-primary" strokeWidth={1.5} />
            <h3 className="mt-4 text-2xl font-medium text-foreground">Message sent</h3>
            <p className="mt-2 text-muted-foreground">
              Thank you for writing. Your message has been received.
            </p>
            <Button
              variant="outline"
              className="mt-6 rounded-full"
              onClick={() => mutation.reset()}
            >
              Send another message
            </Button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-soft md:p-6"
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
    </div>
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

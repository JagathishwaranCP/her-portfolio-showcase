import { ArrowRight, Check } from "lucide-react";
import { useRef, useState } from "react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  expertise,
  expertiseDetails,
  sectionContent,
  expertiseDetailsContent as text,
} from "@/lib/site-content";

export function ExpertiseSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const navigatingToContact = useRef(false);
  const area = selected === null ? undefined : expertise[selected];
  const details = selected === null ? undefined : expertiseDetails[selected];

  return (
    <>
      <PageIntro eyebrow="Expertise" title="Skills built through years of teaching.">
        {sectionContent.expertise}
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-8 md:pb-10 md:grid-cols-2">
        {expertise.map((item, index) => (
          <article
            key={item.title}
            className="relative cursor-pointer rounded-2xl border border-border bg-card p-5 shadow-soft transition duration-200 hover:border-primary/40 focus-within:ring-2 focus-within:ring-ring motion-safe:hover:-translate-y-0.5 md:p-6"
          >
            <p className="font-display text-sm text-gold">0{index + 1}</p>
            <h3 className="mt-2 text-2xl font-medium text-foreground">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  navigatingToContact.current = false;
                  setSelected(index);
                }}
                className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-2xl"
              >
                {item.title}
              </button>
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {item.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
            <p
              aria-hidden="true"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              {text.view} <ArrowRight className="size-4" />
            </p>
          </article>
        ))}
      </section>

      <Dialog
        open={Boolean(area && details)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {area && details && (
          <DialogContent
            fullscreen
            className="dialog-narrow"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              if (!navigatingToContact.current) triggerRef.current?.focus({ preventScroll: true });
            }}
          >
            <DialogHeader className="pr-6 text-left">
              <DialogTitle className="font-display text-2xl">{area.title}</DialogTitle>
              <DialogDescription className="text-base leading-relaxed">
                {details.overview}
              </DialogDescription>
            </DialogHeader>
            <div>
              <h4 className="text-lg font-medium">{text.approach}</h4>
              <ol className="mt-3 space-y-3">
                {details.approach.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-medium text-primary">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{step.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="text-lg font-medium">{text.skills}</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {area.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-primary-soft px-3 py-1 text-sm text-accent-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-secondary/60 p-4">
              <h4 className="font-medium">{text.audience}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {details.audience}
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <DialogClose asChild>
                <Button variant="outline">{text.close}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button asChild>
                  <a
                    href="/#contact"
                    onClick={() => {
                      navigatingToContact.current = true;
                    }}
                  >
                    {text.contact} <ArrowRight />
                  </a>
                </Button>
              </DialogClose>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}

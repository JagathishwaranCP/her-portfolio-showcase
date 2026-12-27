import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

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
import { bookReviewContent as text, bookReviews } from "@/lib/site-content";

export function BookReviewSection() {
  const [active, setActive] = useState(0);
  const [pending, setPending] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = bookReviews.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPaused(media.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (count < 2 || paused || focused || listOpen || hidden || pending !== null) return;
    const timer = window.setTimeout(() => {
      setPending((active + 1) % count);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [active, count, paused, focused, listOpen, hidden, pending]);

  useEffect(() => {
    if (pending === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        setActive(pending);
        setPending(null);
      },
      reduced ? 0 : 450,
    );
    return () => window.clearTimeout(timer);
  }, [pending]);

  const showBook = (index: number) => {
    if (count < 2) return;
    const next = (index + count) % count;
    if (next !== active || pending !== null) setPending(next);
  };
  const current = pending ?? active;

  return (
    <>
      <PageIntro eyebrow={text.eyebrow} title={text.title}>
        {text.description}
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 pb-8 md:pb-10">
        {count === 0 ? (
          <p className="text-muted-foreground">{text.empty}</p>
        ) : (
          <>
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={text.carousel}
              className="grid"
              onFocus={(event) => {
                if (event.target.matches(":focus-visible")) setFocused(true);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
              }}
            >
              {bookReviews.map((book, index) => {
                const visible = index === active;
                return (
                  <article
                    key={`${book.title}-${index}`}
                    aria-hidden={!visible}
                    inert={!visible}
                    aria-roledescription="slide"
                    aria-label={`${index + 1} ${text.of} ${count}`}
                    className={`col-start-1 row-start-1 grid min-w-0 gap-5 rounded-2xl border border-border bg-card p-5 shadow-soft transition-opacity duration-[450ms] ease-in-out motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:p-6 ${
                      visible && pending === null
                        ? "z-10 opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <div>
                      <div className="flex items-start gap-3">
                        <BookOpen className="mt-1 size-6 shrink-0 text-gold" strokeWidth={1.75} />
                        <h3 className="text-2xl font-medium text-foreground">{book.title}</h3>
                      </div>
                      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        {(
                          [
                            [text.author, book.author],
                            [text.publisher, book.publisher],
                            [text.year, book.year],
                            [text.genre, book.genre],
                          ] as const
                        )
                          .filter(([, value]) => value)
                          .map(([label, value]) => (
                            <div key={label} className="min-w-0">
                              <dt className="font-medium text-foreground">{label}</dt>
                              <dd className="mt-0.5 break-words text-muted-foreground">{value}</dd>
                            </div>
                          ))}
                      </dl>
                    </div>
                    <div className="border-t border-border pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                      <h4 className="text-lg font-medium text-foreground">{text.summary}</h4>
                      <p className="mt-2 leading-relaxed whitespace-pre-line text-muted-foreground">
                        {book.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {count > 1 ? (
                <div className="flex flex-wrap items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={text.previous}
                    onClick={() => showBook(current - 1)}
                  >
                    <ChevronLeft />
                  </Button>
                  {bookReviews.map((book, index) => (
                    <button
                      key={`${book.title}-${index}`}
                      type="button"
                      aria-label={`${text.show} ${index + 1}`}
                      aria-current={index === active ? "true" : undefined}
                      onClick={() => showBook(index)}
                      className="flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all motion-reduce:transition-none ${
                          index === active ? "w-5 bg-primary" : "w-2 bg-primary/25"
                        }`}
                      />
                    </button>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={text.next}
                    onClick={() => showBook(current + 1)}
                  >
                    <ChevronRight />
                  </Button>
                </div>
              ) : (
                <div />
              )}

              <Dialog open={listOpen} onOpenChange={setListOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="rounded-full">
                    <BookOpen />
                    {text.all} ({count})
                  </Button>
                </DialogTrigger>
                <DialogContent fullscreen>
                  <DialogHeader className="pr-6 text-left">
                    <DialogTitle className="font-display text-2xl">{text.listTitle}</DialogTitle>
                    <DialogDescription>{text.listDescription}</DialogDescription>
                  </DialogHeader>
                  <ol className="space-y-3">
                    {bookReviews.map((book, index) => (
                      <li
                        key={`${book.title}-${index}`}
                        className="rounded-xl border border-border bg-card p-4"
                      >
                        <h4 className="text-lg font-medium break-words text-foreground">
                          {index + 1}. {book.title}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {[book.author, book.publisher, book.year, book.genre]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                          {book.summary}
                        </p>
                      </li>
                    ))}
                  </ol>
                </DialogContent>
              </Dialog>
            </div>
          </>
        )}
      </div>
    </>
  );
}

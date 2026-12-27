import { ChevronLeft, ChevronRight, ExternalLink, FileText } from "lucide-react";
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
import { researchContent as text, researchPapers, type ResearchPaper } from "@/lib/site-content";

function PaperLink({ paper }: { paper: ResearchPaper }) {
  return paper.url ? (
    <Button asChild className="rounded-full">
      <a href={paper.url} target="_blank" rel="noopener noreferrer">
        {text.read} <ExternalLink />
      </a>
    </Button>
  ) : (
    <Button disabled className="rounded-full">
      {text.unavailable}
    </Button>
  );
}

export function ResearchPaperSection() {
  const [active, setActive] = useState(0);
  const [pending, setPending] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = researchPapers.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      if (media.matches) setPaused(true);
    };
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

  const showPaper = (index: number) => {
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
              {researchPapers.map((paper, index) => {
                const visible = index === active;
                return (
                  <article
                    key={`${paper.title}-${index}`}
                    aria-hidden={!visible}
                    inert={!visible}
                    aria-roledescription="slide"
                    aria-label={`${index + 1} ${text.of} ${count}`}
                    className={`col-start-1 row-start-1 min-w-0 rounded-2xl border border-border bg-card p-5 shadow-soft transition-opacity duration-[450ms] ease-in-out motion-reduce:transition-none md:p-6 ${
                      visible && pending === null
                        ? "z-10 opacity-100"
                        : "pointer-events-none opacity-0"
                    } ${!visible ? "delay-0" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="mt-1 size-6 shrink-0 text-gold" strokeWidth={1.75} />
                      <h3 className="text-2xl font-medium break-words text-foreground">
                        {paper.title}
                      </h3>
                    </div>
                    <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                      <div className="flex gap-2">
                        <dt className="font-medium text-foreground">{text.authors}:</dt>
                        <dd className="text-muted-foreground">{paper.authors}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="font-medium text-foreground">{text.subject}:</dt>
                        <dd className="text-muted-foreground">{paper.subject}</dd>
                      </div>
                    </dl>
                    <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                      <div>
                        <h4 className="text-lg font-medium text-foreground">{text.abstract}</h4>
                        <p className="mt-2 leading-relaxed whitespace-pre-line text-muted-foreground">
                          {paper.abstract}
                        </p>
                        {paper.keywords.length > 0 && (
                          <div className="mt-4">
                            <h4 className="text-sm font-medium text-foreground">{text.keywords}</h4>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {paper.keywords.map((keyword) => (
                                <li
                                  key={keyword}
                                  className="rounded-full bg-primary-soft px-2.5 py-1 text-xs text-accent-foreground"
                                >
                                  {keyword}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <div className="rounded-xl bg-secondary/60 p-4">
                        <h4 className="text-lg font-medium text-foreground">{text.publication}</h4>
                        <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                          {(
                            [
                              [text.status, paper.publication.status],
                              [text.year, paper.publication.year],
                              [text.journal, paper.publication.journal],
                              [text.volume, paper.publication.volume],
                              [text.doi, paper.publication.doi],
                            ] as const
                          )
                            .filter(([, value]) => value)
                            .map(([label, value]) => (
                              <div key={label} className="min-w-0">
                                <dt className="font-medium text-foreground">{label}</dt>
                                <dd className="mt-0.5 break-words text-muted-foreground">
                                  {value}
                                </dd>
                              </div>
                            ))}
                        </dl>
                      </div>
                    </div>
                    <div className="mt-4">
                      <PaperLink paper={paper} />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {count > 1 ? (
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={text.previous}
                    onClick={() => showPaper(current - 1)}
                  >
                    <ChevronLeft />
                  </Button>
                  {researchPapers.map((paper, index) => (
                    <button
                      key={`${paper.title}-${index}`}
                      type="button"
                      aria-label={`${text.show} ${index + 1}`}
                      aria-current={index === active ? "true" : undefined}
                      onClick={() => showPaper(index)}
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
                    onClick={() => showPaper(current + 1)}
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
                    <FileText />
                    {text.fullPapers} ({count})
                  </Button>
                </DialogTrigger>
                <DialogContent fullscreen>
                  <DialogHeader className="pr-6 text-left">
                    <DialogTitle className="font-display text-2xl">{text.listTitle}</DialogTitle>
                    <DialogDescription>{text.listDescription}</DialogDescription>
                  </DialogHeader>
                  <ol className="space-y-3">
                    {researchPapers.map((paper, index) => (
                      <li
                        key={`${paper.title}-${index}`}
                        className="rounded-xl border border-border bg-card p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <h4 className="text-lg font-medium break-words text-foreground">
                              {index + 1}. {paper.title}
                            </h4>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {paper.authors} · {paper.subject}
                              {paper.publication.year && ` · ${paper.publication.year}`}
                            </p>
                          </div>
                          <div className="shrink-0">
                            <PaperLink paper={paper} />
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                          {paper.abstract}
                        </p>
                        {paper.url && (
                          <a
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block max-w-full text-sm break-all text-primary underline underline-offset-4"
                          >
                            {paper.url}
                          </a>
                        )}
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

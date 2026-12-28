import { Download, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getResumeLinks } from "@/lib/resume";
import { resumeContent as text } from "@/lib/site-content";

const links = getResumeLinks(text.url);

export function ResumeDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          size="lg"
          className="rounded-full bg-[#faf8f0] text-[#164b3e] hover:bg-white"
        >
          <FileText />
          {text.button}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[92dvh] w-[calc(100%-1rem)] max-w-5xl flex-col gap-3 rounded-xl p-4 sm:w-[calc(100%-2rem)] sm:p-6">
        <DialogHeader className="shrink-0 pr-8 text-left">
          <DialogTitle className="font-display text-2xl">{text.title}</DialogTitle>
          <DialogDescription>{text.description}</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-border bg-secondary/40">
          {links ? (
            <iframe
              src={links.previewUrl}
              title={text.previewTitle}
              className="size-full border-0 bg-white"
              allow="fullscreen"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground">
              <FileText className="size-10" strokeWidth={1.5} />
              <p>{text.unavailable}</p>
            </div>
          )}
        </div>
        <DialogFooter className="shrink-0">
          {links ? (
            <Button asChild className="rounded-full">
              <a
                href={links.downloadUrl}
                download={text.downloadName}
                target={links.external ? "_blank" : undefined}
                rel={links.external ? "noopener noreferrer" : undefined}
              >
                <Download />
                {text.download}
              </a>
            </Button>
          ) : (
            <Button type="button" disabled className="rounded-full">
              <Download />
              {text.download}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

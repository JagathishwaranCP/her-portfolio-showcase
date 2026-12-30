import { GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { education, educationContent } from "@/lib/site-content";

export function EducationDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" className="rounded-full">
          <GraduationCap />
          {educationContent.button}
        </Button>
      </DialogTrigger>
      <DialogContent fullscreen className="dialog-narrow">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="text-left font-display text-2xl">{educationContent.title}</DialogTitle>
          <DialogDescription className="text-left">{educationContent.description}</DialogDescription>
        </DialogHeader>
        <ol className="education-timeline">
          {education.map((item, index) => (
            <li
              key={`${item.credential}-${item.year}`}
              className="education-point"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <span className="education-point-marker">
                <span className="sr-only">Completed in </span>
                {item.completedYear}
              </span>
              <article className="education-point-card">
                <p className="education-point-year">{item.year}</p>
                <h3 className="mt-2 text-xl leading-snug font-medium text-foreground">{item.credential}</h3>
                <p className="mt-1 text-sm leading-snug font-medium text-muted-foreground">{item.institution}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}

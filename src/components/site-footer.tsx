import { Linkedin } from "lucide-react";

import { adminContent, contactContent, navItems, site } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <p className="font-display text-lg font-medium text-foreground">{site.name}</p>
            <a
              href={contactContent.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={contactContent.linkedinLogoLabel}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Linkedin className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{site.role}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/admin"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {adminContent.link}
          </a>
        </nav>
      </div>
    </footer>
  );
}

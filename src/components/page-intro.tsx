import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 pb-5 md:pt-10 md:pb-6">
      <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-2 max-w-3xl text-3xl font-medium text-balance text-foreground md:text-4xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}

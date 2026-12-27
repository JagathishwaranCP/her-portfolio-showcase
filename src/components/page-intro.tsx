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
    <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:pt-24 md:pb-14">
      <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium text-balance text-foreground md:text-5xl">
        {title}
      </h1>
      {children ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}

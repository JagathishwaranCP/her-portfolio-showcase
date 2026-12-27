import { Award, BookOpen, GraduationCap, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { profileStats } from "@/lib/site-content";

const icons = {
  experience: GraduationCap,
  learners: Users,
  courses: BookOpen,
  workshops: Award,
};

function Counter({ value, start }: { value: number; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min((now - began) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return <>{count}</>;
}

export function ProfileStats({ courseCount }: { courseCount: number }) {
  const ref = useRef<HTMLDListElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <dl ref={ref} className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {profileStats.map((stat, index) => {
        const Icon = icons[stat.id];
        const value = stat.id === "courses" ? courseCount : stat.value;
        return (
          <div
            key={stat.id}
            className={`grid min-w-0 rounded-xl border border-border bg-card p-4 text-foreground shadow-soft ${started ? "profile-stat-float" : ""}`}
            style={{
              animationDelay: `${index * -0.9}s`,
              animationDuration: `${3.6 + index * 0.4}s`,
            }}
          >
            <dt className="row-start-2 mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
              {stat.label}
            </dt>
            <dd className="row-start-1 flex min-w-0 items-center gap-2 font-display text-2xl font-medium text-primary tabular-nums">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Icon className="size-4" strokeWidth={1.75} />
              </span>
              <span>
                <Counter value={value} start={started} />
                {stat.suffix}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

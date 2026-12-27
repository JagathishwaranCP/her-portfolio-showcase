import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";

import { AchievementsSection } from "@/components/sections/achievements";
import { BookReviewSection } from "@/components/sections/book-review";
import { ResearchPaperSection } from "@/components/sections/research-paper";
import { ContactSection } from "@/components/sections/contact";
import { CoursesSection } from "@/components/sections/courses";
import { ExpertiseSection } from "@/components/sections/expertise";
import { ProfileStats } from "@/components/profile-stats";
import { Button } from "@/components/ui/button";
import { getCourses } from "@/lib/courses.functions";
import { homeImage, navItems, site } from "@/lib/site-content";

const sections = [
  { id: "expertise", Component: ExpertiseSection },
  { id: "achievements", Component: AchievementsSection },
  { id: "research-paper", Component: ResearchPaperSection },
  {
    id: "courses",
    Component: function LandingCourses() {
      const courses = Route.useLoaderData();
      return <CoursesSection courses={courses} />;
    },
  },
  { id: "book-review", Component: BookReviewSection },
  { id: "contact", Component: ContactSection },
];

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: () => getCourses(),
  head: () => ({
    meta: [
      { title: "Kiruba Nagini — Educator, Mentor & Course Creator" },
      {
        name: "description",
        content:
          "Meet Kiruba Nagini, an educator and mentor creating clear, practical YouTube courses for learners at every level.",
      },
      { property: "og:title", content: "Kiruba Nagini — Educator, Mentor & Course Creator" },
      {
        property: "og:description",
        content: "Profile of Kiruba Nagini: her teaching, courses and achievements.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const courses = Route.useLoaderData();
  return (
    <>
      <div id="profile">
        <section className="mx-auto max-w-6xl px-5 py-6 md:py-8">
          <div className="bg-cover-gradient grid overflow-hidden rounded-3xl text-[#faf8f0] shadow-lg md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-12">
              <p className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[#faf8f0] uppercase">
                {site.role}
              </p>
              <h1 className="mt-5 text-5xl leading-[1.05] font-medium text-balance md:text-6xl lg:text-7xl">
                {site.name}
              </h1>
              <p className="mt-4 font-display text-xl text-balance text-[#f0dfb8] italic lg:text-2xl">{site.tagline}</p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#faf8f0]/85 lg:text-lg">
                {site.intro}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#faf8f0] text-[#164b3e] hover:bg-white"
                >
                  <a href="/#courses">
                    View courses <ArrowRight />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/40 bg-transparent text-[#faf8f0] hover:bg-white/10 hover:text-white"
                >
                  <a href="/#contact">Get in touch</a>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[22rem] overflow-hidden md:min-h-[32rem]">
              <img
                src={homeImage.src}
                alt={homeImage.alt}
                width={1000}
                height={1200}
                fetchPriority="high"
                className="absolute inset-0 size-full object-cover object-[center_25%]"
              />
              <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#103d32]/90 p-3 backdrop-blur-sm md:inset-x-6 md:bottom-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#faf8f0] text-[#164b3e]">
                  <GraduationCap className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-display text-xl leading-tight font-medium">{site.name}</p>
                  <p className="mt-1 text-sm text-white/90">{site.role}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-8 md:py-10">
            <div className="grid gap-4 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-10">
              <h2 className="text-3xl font-medium text-foreground md:text-4xl">About her</h2>
              <div className="space-y-3 text-lg leading-relaxed text-muted-foreground">
                {site.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <ProfileStats courseCount={courses.length} />
          </div>
        </section>
      </div>

      {sections.map(({ id, Component }, index) => (
        <section
          key={id}
          id={id}
          aria-label={navItems.find((item) => item.id === id)?.label}
          className={`border-t border-border ${index % 2 === 0 ? "bg-secondary/40" : ""}`}
        >
          <Component />
        </section>
      ))}
    </>
  );
}

// All of the site's wording lives here so it is easy to update in one place.
export const site = {
  name: "Kiruba Nagini",
  initials: "KN",
  role: "Educator, Mentor & Course Creator",
  tagline: "Making complex ideas simple, one lesson at a time.",
  intro:
    "I create clear, practical courses that help learners build real skills with confidence. My teaching blends structured fundamentals with hands-on practice, so every lesson leads to something you can use.",
  about: [
    "I am an educator and mentor who believes that anyone can learn anything when it is explained with patience and clarity.",
    "Through my free YouTube courses, I break topics down into short, well-structured lessons that learners can follow at their own pace, from first principles to confident practice.",
    "Alongside teaching, I mentor students and working professionals, helping them plan their learning path and reach their goals.",
  ],
  highlights: [
    { value: "Free", label: "Courses on YouTube" },
    { value: "Step-by-step", label: "Structured lessons" },
    { value: "1:1", label: "Mentoring & guidance" },
  ],
  youtubeUrl: "",
} as const;

export const navItems = [
  { to: "/", label: "Profile" },
  { to: "/expertise", label: "Expertise" },
  { to: "/courses", label: "Courses" },
  { to: "/achievements", label: "Achievements" },
  { to: "/contact", label: "Contact" },
] as const;

export const expertise = [
  {
    title: "Teaching & Instruction",
    description:
      "Designing lessons that move from fundamentals to mastery, with clear explanations and worked examples.",
    skills: ["Concept explanation", "Lesson planning", "Worked examples", "Assessment design"],
  },
  {
    title: "Course Creation",
    description:
      "Planning, recording and publishing complete video courses that learners can follow from start to finish.",
    skills: ["Curriculum design", "Video lessons", "Study material", "Practice exercises"],
  },
  {
    title: "Mentoring",
    description:
      "Guiding students and professionals with personal feedback, learning plans and career direction.",
    skills: ["1:1 guidance", "Learning roadmaps", "Career advice", "Doubt clearing"],
  },
  {
    title: "Communication",
    description:
      "Presenting ideas in simple language so learners of every level can follow along comfortably.",
    skills: ["Public speaking", "Workshops", "Webinars", "Simplified notes"],
  },
] as const;

export type Course = {
  title: string;
  description: string;
  level: string;
  lessons: string;
  /** The YouTube video ID (the part after "v=") used for the thumbnail and link. */
  youtubeId?: string;
};

export const courses: Course[] = [
  {
    title: "Foundations Course",
    description: "Start from zero and build a strong base with short, easy-to-follow lessons.",
    level: "Beginner",
    lessons: "Full playlist",
  },
  {
    title: "Core Concepts Explained",
    description: "The essential ideas every learner needs, explained with clear examples.",
    level: "Beginner to Intermediate",
    lessons: "Full playlist",
  },
  {
    title: "Practice & Problem Solving",
    description: "Guided practice sessions that turn understanding into real confidence.",
    level: "Intermediate",
    lessons: "Full playlist",
  },
  {
    title: "Advanced Masterclass",
    description: "Go deeper with advanced topics, tips and techniques for serious learners.",
    level: "Advanced",
    lessons: "Full playlist",
  },
  {
    title: "Quick Revision Series",
    description: "Fast, focused revision videos to refresh key topics before an exam or interview.",
    level: "All levels",
    lessons: "Short videos",
  },
  {
    title: "Learner Q&A Sessions",
    description: "Answers to the questions learners ask most, collected in one place.",
    level: "All levels",
    lessons: "Live recordings",
  },
];

export const achievements = [
  {
    title: "Free courses for every learner",
    detail: "Published complete video courses on YouTube, open to anyone who wants to learn.",
  },
  {
    title: "Mentor to students and professionals",
    detail: "Guided learners personally through their studies, projects and career choices.",
  },
  {
    title: "Workshops and guest sessions",
    detail: "Delivered talks and hands-on workshops for learning communities.",
  },
] as const;

export const credentials = [
  { title: "Academic qualification", detail: "Degree and institution to be added" },
  { title: "Professional certification", detail: "Certificate and issuer to be added" },
  { title: "Recognition", detail: "Award or honour to be added" },
] as const;

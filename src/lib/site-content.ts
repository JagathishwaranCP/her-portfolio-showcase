// All of the site's wording lives here so it is easy to update in one place.
export const site = {
  "name": "Kiruba Nagini",
  "initials": "KN",
  "role": "Educator, Mentor & Course Creator",
  "tagline": "Making complex ideas simple, one lesson at a time.",
  "intro": "I create clear, practical courses in programming, problem solving and digital learning. With more than ten years of teaching experience, I help students and professionals turn complex ideas into skills they can use with confidence.",
  "about": [
    "I am an educator, course creator and mentor with over ten years of experience helping people learn. I began my career as a classroom instructor in 2016, where I discovered how much a clear explanation and a little encouragement can change a learner's confidence.",
    "My work now combines classroom teaching, online courses and one-to-one mentoring. I design lessons around real examples, short practice activities and regular feedback, helping learners move from their first introduction to a subject to independent problem solving.",
    "Through my free YouTube courses, I break topics into manageable lessons that anyone can follow at their own pace. I also create study notes and revision materials, and work with learning communities to deliver workshops for students and early-career professionals.",
    "Outside the classroom, I enjoy reading about education and psychology, exploring new learning tools and researching ways to make online education more accessible. My goal is to create a welcoming learning environment where every question is valued."
  ],
  "youtubeUrl": "https://www.youtube.com/results?search_query=programming+for+beginners"
} as const;

export const resumeContent = {
  // Paste the Google Drive sharing link here. Set sharing to "Anyone with the link can view".
  url: "",
  button: "Resume",
  title: "Resume",
  description: "View or download Kiruba Nagini's resume.",
  previewTitle: "Kiruba Nagini's resume",
  download: "Download resume",
  downloadName: "Kiruba-Nagini-Resume.pdf",
  unavailable: "The resume is currently unavailable.",
};

export const homeImage = {
  "src": "/images/home-usa-professional-woman.jpg",
  "alt": "Smiling professional woman in a gray blazer sitting by a window",
  "experience": "13+ years of experience",
  "students": "Trained around 100+ students"
} as const;

export const navItems = [
  { id: "profile", label: "Profile" },
  { id: "expertise", label: "Expertise" },
  { id: "achievements", label: "Achievements" },
  { id: "research-paper", label: "Research Paper" },
  { id: "courses", label: "Courses" },
  { id: "book-review", label: "Book Review" },
  { id: "contact", label: "Contact" },
] as const;

export const mobileNavContent = {
  open: "Open sections menu",
  label: "Mobile sections",
  description: "Choose a section to view.",
};

export const expertise = [
  {
    "title": "Teaching & Instruction",
    "description": "Designing lessons that move from fundamentals to mastery, with clear explanations and worked examples.",
    "skills": [
      "Concept explanation",
      "Lesson planning",
      "Worked examples",
      "Assessment design"
    ]
  },
  {
    "title": "Course Creation",
    "description": "Planning, recording and publishing complete video courses that learners can follow from start to finish.",
    "skills": [
      "Curriculum design",
      "Video lessons",
      "Study material",
      "Practice exercises"
    ]
  },
  {
    "title": "Mentoring",
    "description": "Guiding students and professionals with personal feedback, learning plans and career direction.",
    "skills": [
      "1:1 guidance",
      "Learning roadmaps",
      "Career advice",
      "Doubt clearing"
    ]
  },
  {
    "title": "Communication",
    "description": "Presenting ideas in simple language so learners of every level can follow along comfortably.",
    "skills": [
      "Public speaking",
      "Workshops",
      "Webinars",
      "Simplified notes"
    ]
  },
  {
    "title": "Educational Research",
    "description": "Studying how learners engage with lessons, practice activities and feedback to improve teaching methods.",
    "skills": [
      "Research design",
      "Learner surveys",
      "Data analysis",
      "Academic writing"
    ]
  },
  {
    "title": "Digital Learning",
    "description": "Building accessible online learning experiences with interactive resources, quizzes and collaborative activities.",
    "skills": [
      "Learning platforms",
      "Interactive quizzes",
      "Accessible content",
      "Online collaboration"
    ]
  }
] as const;

// Sample statistics: update these with actual workshop numbers.
export const profileStats = [
  {
    "id": "courses",
    "value": 0,
    "suffix": "",
    "label": "Available courses"
  },
  {
    "id": "workshops",
    "value": 35,
    "suffix": "+",
    "label": "Workshops conducted"
  }
] as const;

export const expertiseDetailsContent = {
  "view": "View details",
  "approach": "Approach",
  "skills": "Skills and focus areas",
  "audience": "Who it is for",
  "contact": "Get in touch",
  "close": "Close",
  "outcomes": "What learners can expect"
};

export const expertiseDetails = [
  {
    "overview": "Each lesson is planned around clear learning goals. I introduce one idea at a time, connect it to familiar examples and check understanding before moving on to more advanced topics.",
    "approach": [
      {
        "title": "Plan the lesson",
        "detail": "Break a broad subject into manageable steps and identify what learners need to know first."
      },
      {
        "title": "Explain with examples",
        "detail": "Use worked examples, visual explanations and everyday comparisons to make difficult concepts easier to follow."
      },
      {
        "title": "Check understanding",
        "detail": "Use questions, practice activities and feedback to identify gaps and reinforce learning."
      }
    ],
    "audience": "Students, beginners starting a new subject and learners who want to strengthen their foundations.",
    "outcomes": [
      "Clear lesson notes and worked examples",
      "Practice assessments with feedback",
      "A structured path from beginner to advanced topics"
    ]
  },
  {
    "overview": "I turn a subject into a structured video course, from planning the curriculum to recording lessons and preparing supporting study materials.",
    "approach": [
      {
        "title": "Design the curriculum",
        "detail": "Organise lessons into a logical sequence, with clear objectives and a consistent learning path."
      },
      {
        "title": "Create the lessons",
        "detail": "Prepare scripts, record explanations and edit videos so learners can focus on the essential ideas."
      },
      {
        "title": "Support continued learning",
        "detail": "Provide summaries, practice exercises and revision materials that learners can revisit at their own pace."
      }
    ],
    "audience": "Independent learners, online students and anyone who prefers to learn through video.",
    "outcomes": [
      "A complete course outline",
      "Recorded lessons with supporting notes",
      "Revision exercises for each learning module"
    ]
  },
  {
    "overview": "Mentoring is tailored to each learner. I help learners set realistic goals, choose a learning plan and work through challenges with regular feedback.",
    "approach": [
      {
        "title": "Understand goals",
        "detail": "Discuss current knowledge, interests and the outcomes the learner wants to achieve."
      },
      {
        "title": "Build a personal plan",
        "detail": "Create a step-by-step roadmap with manageable milestones and suitable learning resources."
      },
      {
        "title": "Review progress",
        "detail": "Meet regularly to answer questions, give constructive feedback and adjust the plan as needed."
      }
    ],
    "audience": "Students and working professionals seeking personalised academic or career guidance.",
    "outcomes": [
      "A personalised learning roadmap",
      "Monthly progress reviews",
      "Preparation for interviews and career decisions"
    ]
  },
  {
    "overview": "I adapt my communication to the audience, whether I am leading a workshop, presenting to a group or explaining an idea in a small discussion.",
    "approach": [
      {
        "title": "Know the audience",
        "detail": "Consider the audience's background and choose language and examples that are relevant to them."
      },
      {
        "title": "Structure the message",
        "detail": "Organise presentations around a clear main point, supporting examples and a concise conclusion."
      },
      {
        "title": "Encourage participation",
        "detail": "Invite questions and discussion, and use interactive activities to keep people engaged."
      }
    ],
    "audience": "Workshop participants, students and professionals who want to explain ideas with confidence.",
    "outcomes": [
      "Interactive workshops",
      "Live webinars and question sessions",
      "Simplified notes for different audiences"
    ]
  },
  {
    "overview": "I combine classroom observations with learner feedback to understand which teaching methods work best. My research focuses on accessible education, active learning and the use of technology in teaching.",
    "approach": [
      {
        "title": "Define the question",
        "detail": "Identify a learning challenge through classroom observations and conversations with students."
      },
      {
        "title": "Gather and analyse feedback",
        "detail": "Review surveys, assessments and participation patterns while respecting learner privacy."
      },
      {
        "title": "Apply the findings",
        "detail": "Turn the findings into practical changes and review their effect in subsequent lessons."
      }
    ],
    "audience": "Educators, learning organisations and students interested in educational research.",
    "outcomes": [
      "Learner feedback reports",
      "Evidence-informed teaching recommendations",
      "Research summaries for educators"
    ]
  },
  {
    "overview": "I design online learning spaces that are easy to navigate and accessible to learners with different needs, combining video, written resources and interactive practice.",
    "approach": [
      {
        "title": "Choose the right tools",
        "detail": "Select simple platforms that support the learning goals and work across devices."
      },
      {
        "title": "Create interactive resources",
        "detail": "Develop quizzes, discussion prompts and downloadable materials with captions and clear formatting."
      },
      {
        "title": "Improve through feedback",
        "detail": "Review learner activity and update resources that need clearer explanations."
      }
    ],
    "audience": "Online learners, educators and organisations developing digital courses.",
    "outcomes": [
      "Accessible digital course materials",
      "Self-paced quizzes and activities",
      "Collaborative online learning spaces"
    ]
  }
] as const;

export type CourseVideo = {
  title: string;
  youtubeUrl: string;
};

export type Course = {
  id?: string;
  title: string;
  description: string;
  level: string;
  lessons: string;
  /** The YouTube video ID (the part after "v=") used for the thumbnail and player. */
  youtubeId?: string;
  /** Alternatively, a full YouTube video or playlist URL. */
  youtubeUrl?: string;
  /** Additional videos shown when the course is opened. */
  additionalVideos?: CourseVideo[] | undefined;
};

export const courses: Course[] = [
  {
    "title": "Foundations Course",
    "description": "Start from zero and build a strong base with short lessons, guided examples and beginner-friendly exercises. Includes an introduction to core ideas, practical demonstrations and a review of common questions.",
    "level": "Beginner",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=ucl_f5tCkcc",
    "additionalVideos": [
      {
        "title": "Understanding the core ideas",
        "youtubeUrl": "https://www.youtube.com/watch?v=aircAruvnKk"
      },
      {
        "title": "Reviewing the learning process",
        "youtubeUrl": "https://www.youtube.com/watch?v=IHZwWFHWa-w"
      }
    ]
  },
  {
    "title": "Core Concepts Explained",
    "description": "Learn essential programming concepts through clear explanations and live demonstrations. Follow along with variables, functions and everyday coding patterns, then apply them to small exercises.",
    "level": "Beginner to Intermediate",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=kqtD5dpn9C8",
    "additionalVideos": [
      {
        "title": "Building a complete beginner project",
        "youtubeUrl": "https://www.youtube.com/watch?v=rfscVS0vtbw"
      },
      {
        "title": "Exploring JavaScript fundamentals",
        "youtubeUrl": "https://www.youtube.com/watch?v=W6NZfCO5SIk"
      }
    ]
  },
  {
    "title": "Practice & Problem Solving",
    "description": "Develop confidence by breaking problems into smaller steps. Each session combines a worked example with practice activities that help you explain your reasoning and check your solution.",
    "level": "Intermediate",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=fNk_zzaMoSs",
    "additionalVideos": [
      {
        "title": "Introduction to machine learning",
        "youtubeUrl": "https://www.youtube.com/watch?v=ukzFI9rgwfU"
      },
      {
        "title": "Applying machine learning in practice",
        "youtubeUrl": "https://www.youtube.com/watch?v=i_LwzRVP7bg"
      }
    ]
  },
  {
    "title": "Advanced Masterclass",
    "description": "Explore advanced programming, data structures and application development. These sessions connect theory with practical projects and show how to write clearer, more efficient solutions.",
    "level": "Advanced",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=8jLOx1hD3_o",
    "additionalVideos": [
      {
        "title": "Working with data structures",
        "youtubeUrl": "https://www.youtube.com/watch?v=RBSGKlAvoiM"
      },
      {
        "title": "Building interfaces with React",
        "youtubeUrl": "https://www.youtube.com/watch?v=Ke90Tje7VS0"
      }
    ]
  },
  {
    "title": "Quick Revision Series",
    "description": "Refresh important concepts before an exam or interview with focused visual explanations, key takeaways and practice questions designed for self-paced revision.",
    "level": "All levels",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=aircAruvnKk",
    "additionalVideos": [
      {
        "title": "Visualising vectors and linear algebra",
        "youtubeUrl": "https://www.youtube.com/watch?v=fNk_zzaMoSs"
      },
      {
        "title": "Revisiting machine learning concepts",
        "youtubeUrl": "https://www.youtube.com/watch?v=ukzFI9rgwfU"
      }
    ]
  },
  {
    "title": "Learner Q&A Sessions",
    "description": "Find answers to common learner questions about getting started, choosing a study routine and overcoming difficult topics, with demonstrations drawn from popular programming lessons.",
    "level": "All levels",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=kqtD5dpn9C8",
    "additionalVideos": [
      {
        "title": "Getting started with JavaScript",
        "youtubeUrl": "https://www.youtube.com/watch?v=W6NZfCO5SIk"
      },
      {
        "title": "Answering questions about React",
        "youtubeUrl": "https://www.youtube.com/watch?v=Ke90Tje7VS0"
      }
    ]
  },
  {
    "title": "Python Projects for Beginners",
    "description": "Build confidence in Python by creating small projects and practising debugging. Suitable for learners who want to move from reading code to writing their own programs.",
    "level": "Beginner",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=rfscVS0vtbw",
    "additionalVideos": [
      {
        "title": "Python essentials in one hour",
        "youtubeUrl": "https://www.youtube.com/watch?v=kqtD5dpn9C8"
      },
      {
        "title": "Comparing concepts in JavaScript",
        "youtubeUrl": "https://www.youtube.com/watch?v=W6NZfCO5SIk"
      }
    ]
  },
  {
    "title": "Web Development Essentials",
    "description": "Discover how modern websites and interactive applications are built. Learn JavaScript fundamentals and React components through practical examples and guided exercises.",
    "level": "Beginner to Intermediate",
    "lessons": "3 videos",
    "youtubeUrl": "https://www.youtube.com/watch?v=W6NZfCO5SIk",
    "additionalVideos": [
      {
        "title": "Creating your first React application",
        "youtubeUrl": "https://www.youtube.com/watch?v=Ke90Tje7VS0"
      },
      {
        "title": "Understanding data structures",
        "youtubeUrl": "https://www.youtube.com/watch?v=RBSGKlAvoiM"
      }
    ]
  }
];

export const achievements = [
  {
    "year": "2016",
    "title": "Started a career in education",
    "detail": "Joined Brightpath Learning Academy as an instructor and developed foundational lessons for a group of 60 students."
  },
  {
    "year": "2018",
    "title": "Launched free online courses",
    "detail": "Published the first complete video course series on YouTube, giving learners free access to lessons and supporting study notes."
  },
  {
    "year": "2020",
    "title": "Expanded learning through live workshops",
    "detail": "Organised online workshops and mentoring sessions to help students continue learning remotely and prepare for assessments."
  },
  {
    "year": "2023",
    "title": "Reached 1,000 learners",
    "detail": "Grew the learning community to more than 1,000 students and professionals through courses, webinars and personal mentoring."
  },
  {
    "year": "2025",
    "title": "Recognised for innovative teaching",
    "detail": "Received the Brightpath Educator of the Year award for creating accessible lessons and supporting learner progress."
  }
] as const;

export const credentials = [
  {
    "year": "2014",
    "title": "Bachelor of Science in Computer Science",
    "detail": "Westbridge University — Graduated with distinction, focusing on programming, mathematics and software development."
  },
  {
    "year": "2016",
    "title": "Master of Education",
    "detail": "Northfield Institute of Education — Specialised in curriculum design, educational psychology and classroom assessment."
  },
  {
    "year": "2019",
    "title": "Digital Teaching Certificate",
    "detail": "Online Learning Institute — Completed training in accessible online courses, instructional video and digital assessment."
  },
  {
    "year": "2022",
    "title": "Professional Mentoring Certificate",
    "detail": "Learning Leaders Academy — Trained in coaching, career guidance and personalised development planning."
  },
  {
    "year": "2025",
    "title": "Educator of the Year",
    "detail": "Brightpath Learning Academy — Recognised for teaching excellence and contributions to the learning community."
  }
] as const;

export type ResearchPaper = {
  title: string;
  authors: string;
  subject: string;
  keywords: string[];
  abstract: string;
  publication: {
    status: string;
    journal: string;
    year: string;
    volume: string;
    doi: string;
  };
  /** Link to the full paper or its publication page. */
  url: string;
};

export const researchContent = {
  "eyebrow": "Research Paper",
  "title": "Research and publications.",
  "description": "Research work, findings and contributions to education. The publications shown are illustrative demo content.",
  "authors": "Author(s)",
  "subject": "Subject area",
  "keywords": "Keywords",
  "abstract": "Abstract",
  "publication": "Publication information",
  "status": "Status",
  "journal": "Journal or conference",
  "year": "Year",
  "volume": "Volume, issue and pages",
  "doi": "DOI",
  "read": "Read paper",
  "unavailable": "Paper link to be added",
  "fullPapers": "Full papers",
  "listTitle": "All research papers",
  "listDescription": "Browse all research papers and open each paper using its link.",
  "carousel": "Research papers",
  "previous": "Previous paper",
  "next": "Next paper",
  "pause": "Pause automatic switching",
  "resume": "Resume automatic switching",
  "show": "Show paper",
  "of": "of",
  "empty": "No research papers have been added yet."
};

// Sample papers: replace with her actual publications and links.
export const researchPapers: ResearchPaper[] = [
  {
    "title": "Structured Learning Pathways for Beginners",
    "authors": "Kiruba Nagini",
    "subject": "Education",
    "keywords": [
      "Structured learning",
      "Beginners",
      "Curriculum design"
    ],
    "abstract": "This study examines how a structured sequence of lessons helps beginners develop confidence in unfamiliar subjects. It compares scaffolded lessons with less structured self-study and considers the role of worked examples, practice and timely feedback.",
    "publication": {
      "status": "Published (demo)",
      "journal": "Journal of Learning and Teaching",
      "year": "2025",
      "volume": "Vol. 8, Issue 2, pp. 24–36",
      "doi": "Demo reference: DEMO-EDU-2025-001"
    },
    "url": "/papers/sample-paper-1.html"
  },
  {
    "title": "Short Video Lessons and Active Online Learning",
    "authors": "Kiruba Nagini",
    "subject": "Online learning",
    "keywords": [
      "Video lessons",
      "Active learning",
      "Online education"
    ],
    "abstract": "This paper explores the relationship between short instructional videos and active participation in online courses. It considers how quizzes, reflection prompts and practical tasks can encourage learners to apply what they watch.",
    "publication": {
      "status": "Published (demo)",
      "journal": "International Conference on Digital Education",
      "year": "2024",
      "volume": "Proceedings, pp. 112–120",
      "doi": "Demo reference: DEMO-EDU-2024-002"
    },
    "url": "/papers/sample-paper-2.html"
  },
  {
    "title": "Personalised Mentoring and Learner Progress",
    "authors": "Kiruba Nagini",
    "subject": "Mentoring",
    "keywords": [
      "Mentoring",
      "Feedback",
      "Learning goals"
    ],
    "abstract": "This paper investigates how regular mentoring and personalised feedback support students and early-career professionals. It focuses on goal setting, progress reviews and the development of sustainable study habits.",
    "publication": {
      "status": "Published (demo)",
      "journal": "Review of Educational Practice",
      "year": "2023",
      "volume": "Vol. 5, Issue 1, pp. 45–57",
      "doi": "Demo reference: DEMO-EDU-2023-003"
    },
    "url": "/papers/sample-paper-3.html"
  },
  {
    "title": "Designing Accessible and Inclusive Digital Classrooms",
    "authors": "Kiruba Nagini",
    "subject": "Educational technology",
    "keywords": [
      "Accessibility",
      "Inclusive education",
      "Digital classrooms"
    ],
    "abstract": "This paper examines practical approaches to making digital classrooms accessible to learners with different needs. It discusses captions, readable course materials, mobile access and flexible ways to demonstrate understanding.",
    "publication": {
      "status": "Published (demo)",
      "journal": "Digital Education Quarterly",
      "year": "2026",
      "volume": "Vol. 3, Issue 4, pp. 8–19",
      "doi": "Demo reference: DEMO-EDU-2026-004"
    },
    "url": "/papers/sample-paper-4.html"
  }
];

export type BookReview = {
  title: string;
  review?: string;
  learnings?: string[];
  rating?: string;
  author: string;
  publisher: string;
  year: string;
  genre: string;
  summary: string;
};

export const bookReviewContent = {
  "eyebrow": "Book Review",
  "title": "Books and reflections.",
  "description": "Books that inspire my reading, learning and teaching.",
  "author": "Author",
  "publisher": "Publisher",
  "year": "Year",
  "genre": "Genre",
  "summary": "Summary",
  "rating": "Rating",
  "review": "Review",
  "learnings": "Key learnings",
  "carousel": "Book reviews",
  "previous": "Previous book",
  "next": "Next book",
  "show": "Show book",
  "of": "of",
  "all": "All books",
  "listTitle": "All book reviews",
  "listDescription": "Browse all books and their summaries.",
  "empty": "No book reviews have been added yet."
};

export const bookReviews: BookReview[] = [
  {
    "title": "Atomic Habits",
    "author": "James Clear",
    "publisher": "Avery",
    "year": "2018",
    "genre": "Self-development",
    "rating": "5/5",
    "summary": "James Clear explains how small, consistent changes can lead to meaningful long-term improvement. The book presents a practical framework for building good habits and breaking unhelpful ones.",
    "review": "A clear and accessible guide that is especially useful for learners who struggle to maintain a study routine. Its emphasis on consistency encourages students to focus on daily progress.",
    "learnings": [
      "Start with small daily actions",
      "Make helpful habits easy to repeat",
      "Review progress regularly"
    ]
  },
  {
    "title": "Mindset: The New Psychology of Success",
    "author": "Carol S. Dweck",
    "publisher": "Random House",
    "year": "2006",
    "genre": "Psychology and education",
    "rating": "4.5/5",
    "summary": "Carol Dweck explores the difference between fixed and growth mindsets and how beliefs about ability influence the way people approach challenges, effort and feedback.",
    "review": "This book offers valuable perspective for both teachers and students. It encourages educators to recognise effort, effective strategies and improvement when giving feedback.",
    "learnings": [
      "Treat mistakes as opportunities to learn",
      "Give specific, constructive feedback",
      "Encourage curiosity and persistence"
    ]
  },
  {
    "title": "Make It Stick",
    "author": "Peter C. Brown, Henry L. Roediger III and Mark A. McDaniel",
    "publisher": "Bellevue Literary Press",
    "year": "2014",
    "genre": "Learning science",
    "rating": "5/5",
    "summary": "Drawing on cognitive science, this book describes learning techniques such as retrieval practice, spaced repetition and interleaving, and explains why some familiar study habits are less effective.",
    "review": "A practical resource for designing lessons and revision sessions. The ideas translate directly into quizzes, recall exercises and review schedules for online courses.",
    "learnings": [
      "Use active recall to check understanding",
      "Space practice over several sessions",
      "Mix related topics during revision"
    ]
  }
];

export const sectionContent = {
  expertise: "The areas I work in every day, and the strengths I bring to every learner.",
  achievements: "The work I am proud of and the qualifications behind my teaching.",
};

export const coursesContent = {
  eyebrow: "Courses",
  title: "Learn with me on YouTube.",
  description: "Complete video courses, free to watch, organised so you always know what to learn next.",
  fullCourses: "Full courses",
  listTitle: "All courses",
  listDescription: "Browse all courses and open each course to see its videos.",
  channel: "Visit the YouTube channel",
};

export const courseVideoContent = {
  open: "Open course",
  videos: "Course videos",
  video: "Video",
  watch: "Watch on YouTube",
  firstVideo: "Introduction",
  thumbnail: "video thumbnail",
  course: "Course",
  noVideos: "No videos have been added to this course yet.",
  play: "Play",
  newTab: "on YouTube (opens in a new tab)",
  unavailable: "The YouTube video for this course has not been added yet.",
};

export const adminContent = {
  link: "Admin",
  title: "Course administration",
  description: "Add and manage the courses and YouTube videos shown on the portfolio.",
  metaTitle: "Admin — Kiruba Nagini",
  login: "Sign in",
  logout: "Sign out",
  setupTitle: "Create admin password",
  setupDescription: "Create a password to protect course administration.",
  loginDescription: "Enter your admin password to manage courses.",
  password: "Password",
  confirmPassword: "Confirm password",
  createPassword: "Create password",
  passwordMismatch: "Passwords do not match.",
  passwordLength: "Use a password between 8 and 128 characters.",
  invalidPassword: "Incorrect password.",
  tooManyAttempts: "Too many sign-in attempts. Please try again in 15 minutes.",
  unauthorized: "Please sign in to manage courses.",
  setupUnavailable:
    "Set ADMIN_PASSWORD on the server to enable administration, or create the password from the local development site.",
  alreadyConfigured: "An admin password already exists. Please sign in.",
  add: "Add course",
  edit: "Edit",
  editTitle: "Edit course",
  save: "Save changes",
  cancel: "Cancel",
  delete: "Delete",
  confirmDelete: "Confirm delete",
  courseTitle: "Course title",
  courseDescription: "Course details",
  youtube: "YouTube video link",
  youtubePlaceholder: "https://www.youtube.com/watch?v=...",
  youtubeHint: "Supports YouTube videos, Shorts and playlists.",
  additionalVideos: "Additional course videos",
  additionalVideoTitle: "Video title",
  additionalVideoUrl: "YouTube video link",
  addVideo: "Add video",
  removeVideo: "Remove video",
  level: "Level",
  levelPlaceholder: "e.g. Beginner",
  lessons: "Lessons or format",
  lessonsPlaceholder: "e.g. 10 lessons",
  required: "This field is required.",
  tooLong: "This field is too long.",
  invalidYoutube: "Please enter a valid YouTube video or playlist link.",
  invalid: "Please check the highlighted fields.",
  manage: "Manage courses",
  empty: "No courses yet. Add your first course.",
  publicEmpty: "No courses are available yet.",
  saved: "Course saved and published.",
  deleted: "Course deleted.",
  failure: "Something went wrong. Please try again.",
  notFound: "This course no longer exists.",
  loading: "Loading…",
  saving: "Saving…",
  view: "View portfolio",
  noVideo: "No YouTube video",
  preview: "Video preview",
};

export type AcademicField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "number" | "textarea" | "select" | "file" | "youtube";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  max?: number;
  wide?: boolean;
};

export type AcademicForm = {
  title: string;
  description: string;
  groups: { title: string; fields: AcademicField[] }[];
};

export const academicFormText = {
  optional: "(optional)",
  select: "Select an option",
  submit: "Submit",
  submitting: "Submitting…",
  successTitle: "Submission received",
  success: "Thank you. Your submission has been saved.",
  another: "Submit another",
  failure: "Your submission could not be saved. Please try again.",
  invalid: "Please check the highlighted fields.",
  pdfHint: "PDF only, up to 10 MB.",
  documentHint: "PDF, DOC or DOCX, up to 10 MB.",
  trap: "Website",
};

export const academicForms = {
  faculty: {
    title: "Faculty Expertise Form",
    description:
      "Share your personal details, qualifications, experience, expertise and research interests.",
    groups: [
      {
        title: "Personal details",
        fields: [
          { name: "fullName", label: "Full name", required: true, max: 100 },
          { name: "email", label: "Email address", type: "email", required: true, max: 255 },
          { name: "phone", label: "Phone number", type: "tel", max: 30 },
          { name: "institution", label: "Institution", required: true },
          { name: "department", label: "Department", required: true },
          {
            name: "designation",
            label: "Designation",
            required: true,
            placeholder: "e.g. Assistant Professor",
          },
          { name: "biography", label: "Short biography", type: "textarea", wide: true },
        ],
      },
      {
        title: "Qualifications",
        fields: [
          {
            name: "highestQualification",
            label: "Highest qualification",
            type: "select",
            required: true,
            options: [
              "Bachelor's degree",
              "Master's degree",
              "M.Phil.",
              "Ph.D.",
              "Postdoctoral",
              "Diploma",
              "Other",
            ],
          },
          {
            name: "qualifications",
            label: "Qualification details",
            type: "textarea",
            required: true,
            wide: true,
            placeholder:
              "List each degree or certification, the institution and the year completed.",
          },
        ],
      },
      {
        title: "Experience",
        fields: [
          { name: "experienceYears", label: "Years of experience", type: "number", required: true },
          {
            name: "experience",
            label: "Teaching and professional experience",
            type: "textarea",
            required: true,
            wide: true,
            placeholder: "Describe your roles, institutions, duration and responsibilities.",
          },
        ],
      },
      {
        title: "Expertise and research",
        fields: [
          {
            name: "expertise",
            label: "Areas of expertise",
            type: "textarea",
            required: true,
            placeholder: "List your subjects and specialist skills.",
          },
          {
            name: "researchInterests",
            label: "Research interests",
            type: "textarea",
            required: true,
            placeholder: "Describe the topics you research or want to explore.",
          },
        ],
      },
    ],
  },
  research: {
    title: "Research Paper Form",
    description: "Submit a research paper with its abstract, publication information and PDF.",
    groups: [
      {
        title: "Research paper details",
        fields: [
          { name: "title", label: "Paper title", required: true, wide: true, max: 300 },
          { name: "authors", label: "Author(s)", required: true, max: 500 },
          { name: "subject", label: "Subject area", required: true },
          {
            name: "keywords",
            label: "Keywords",
            placeholder: "Separate keywords with commas",
            wide: true,
          },
        ],
      },
      {
        title: "Abstract",
        fields: [
          {
            name: "abstract",
            label: "Abstract",
            type: "textarea",
            required: true,
            max: 5000,
            wide: true,
          },
        ],
      },
      {
        title: "Publication information",
        fields: [
          {
            name: "status",
            label: "Publication status",
            type: "select",
            required: true,
            options: ["Published", "Accepted", "Under review", "Preprint", "Unpublished"],
          },
          { name: "year", label: "Publication year", type: "number" },
          { name: "publication", label: "Journal or conference", wide: true },
          { name: "volume", label: "Volume, issue and pages" },
          { name: "doi", label: "DOI", placeholder: "10.xxxx/xxxxx" },
          {
            name: "url",
            label: "Publication URL",
            type: "url",
            wide: true,
            placeholder: "https://",
          },
        ],
      },
      {
        title: "PDF upload",
        fields: [
          { name: "file", label: "Research paper PDF", type: "file", required: true, wide: true },
        ],
      },
    ],
  },
  video: {
    title: "Video Submission Form",
    description: "Share an educational video from YouTube.",
    groups: [
      {
        title: "Educational video details",
        fields: [
          { name: "title", label: "Video title", required: true, wide: true, max: 300 },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            required: true,
            max: 3000,
            wide: true,
          },
          {
            name: "youtube",
            label: "YouTube link",
            type: "youtube",
            required: true,
            wide: true,
            placeholder: "https://www.youtube.com/watch?v=...",
          },
          { name: "subject", label: "Subject area" },
          {
            name: "level",
            label: "Learning level",
            type: "select",
            options: ["All levels", "Beginner", "Intermediate", "Advanced"],
          },
          { name: "language", label: "Language" },
        ],
      },
    ],
  },
  book: {
    title: "Book Review Form",
    description: "Submit a book review with a summary, key learnings and a supporting document.",
    groups: [
      {
        title: "Book details",
        fields: [
          { name: "title", label: "Book title", required: true, max: 300 },
          { name: "author", label: "Book author(s)", required: true, max: 300 },
          { name: "publisher", label: "Publisher" },
          { name: "year", label: "Publication year", type: "number" },
          { name: "isbn", label: "ISBN", max: 20 },
          { name: "genre", label: "Genre or subject" },
        ],
      },
      {
        title: "Review",
        fields: [
          {
            name: "summary",
            label: "Summary",
            type: "textarea",
            required: true,
            max: 5000,
            wide: true,
          },
          {
            name: "learnings",
            label: "Key learnings",
            type: "textarea",
            required: true,
            max: 5000,
            wide: true,
          },
          {
            name: "review",
            label: "Review",
            type: "textarea",
            required: true,
            max: 5000,
            wide: true,
          },
          {
            name: "rating",
            label: "Rating",
            type: "select",
            options: ["5 - Excellent", "4 - Very good", "3 - Good", "2 - Fair", "1 - Poor"],
          },
        ],
      },
      {
        title: "Document upload",
        fields: [{ name: "file", label: "Review document", type: "file", wide: true }],
      },
    ],
  },
} satisfies Record<string, AcademicForm>;

export const academicValidation = {
  required: "This field is required.",
  tooLong: "This field is too long.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number.",
  url: "Please enter a valid URL starting with http:// or https://.",
  youtube: "Please enter a valid YouTube video link.",
  number: "Please enter a valid whole number.",
  option: "Please select a valid option.",
  emptyFile: "The selected file is empty.",
  fileSize: "The file must be 10 MB or smaller.",
  pdf: "Please upload a valid PDF file.",
  document: "Please upload a valid PDF, DOC or DOCX file.",
};

export const aboutContent = {
  "title": "About me",
  "facts": [
    {
      "label": "Location",
      "value": "Austin, Texas, USA"
    },
    {
      "label": "Experience",
      "value": "10+ years, since 2016"
    },
    {
      "label": "Languages",
      "value": "English, Tamil and Hindi"
    },
    {
      "label": "Teaching format",
      "value": "Online, classroom and hybrid"
    }
  ],
  "statsTitle": "Teaching at a glance",
  "experienceTitle": "Professional experience",
  "experience": [
    {
      "period": "2022 – Present",
      "role": "Lead Educator and Course Creator",
      "organisation": "Brightpath Learning Academy",
      "detail": "Leads curriculum development, creates online video courses and mentors a team of instructors."
    },
    {
      "period": "2019 – 2022",
      "role": "Senior Instructor and Mentor",
      "organisation": "Northfield Learning Centre",
      "detail": "Taught intermediate programming and problem-solving courses, and introduced personalised mentoring plans."
    },
    {
      "period": "2016 – 2019",
      "role": "Classroom Instructor",
      "organisation": "Brightpath Learning Academy",
      "detail": "Developed beginner lessons, delivered classroom sessions and prepared assessments for new learners."
    }
  ],
  "skillsTitle": "Teaching strengths",
  "skills": [
    {
      "label": "Teaching and lesson design",
      "value": 95
    },
    {
      "label": "Online course creation",
      "value": 90
    },
    {
      "label": "Mentoring and coaching",
      "value": 92
    },
    {
      "label": "Public speaking",
      "value": 85
    }
  ]
} as const;

export const contactContent = {
  "detailsTitle": "Contact information",
  "items": [
    {
      "id": "email",
      "label": "Email",
      "value": "hello@example.com",
      "href": "mailto:hello@example.com"
    },
    {
      "id": "phone",
      "label": "Phone (demo)",
      "value": "+1 (202) 555-0147",
      "href": "tel:+12025550147"
    },
    {
      "id": "location",
      "label": "Location",
      "value": "Austin, Texas, USA",
      "href": ""
    },
    {
      "id": "hours",
      "label": "Availability",
      "value": "Monday–Friday, 9:00 AM–5:00 PM CT",
      "href": ""
    }
  ],
  "servicesTitle": "How we can work together",
  "services": [
    "Course questions and study guidance",
    "One-to-one mentoring and career planning",
    "Workshops, guest lectures and collaborations"
  ],
  "response": "Messages are usually answered within two business days.",
  "faqTitle": "Frequently asked questions"
} as const;

export const contactFaqs = [
  {
    "question": "Are the courses free?",
    "answer": "Yes. The courses listed on this portfolio can be watched for free on YouTube."
  },
  {
    "question": "Can beginners join the courses?",
    "answer": "Yes. Start with the Foundations Course or Python Projects for Beginners if you are new to programming."
  },
  {
    "question": "How can I request mentoring or a workshop?",
    "answer": "Send a message describing your goals, preferred schedule and the type of session you need."
  }
] as const;

export const demoNotice = "Demo website — the profile details, achievements, publications and contact information shown are illustrative." as const;

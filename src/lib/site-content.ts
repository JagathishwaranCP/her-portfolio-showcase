// All of the site's wording lives here so it is easy to update in one place.
export const site = {
  "name": "Kiruba Nagini R",
  "initials": "KN",
  "role": "Authorised Affiliate Partner, British Learning",
  "tagline": "Professor of Practice, Data Analytics | Leadership Development Consultant | Corporate Trainer",
  "intro": "Bengaluru, India. I guide students seeking admission to British Learning's online education programmes.",
  "about": [
    "Professor of Practice in Data Analytics at Miles Education, with over 14 years of experience in academia and academic leadership. Educator, corporate trainer and coach specialising in data analytics and artificial intelligence for students and professionals.",
    "Expertise spans Artificial Intelligence, Machine Learning Algorithms, Deep Learning, Natural Language Processing, Statistics and the development of AI agents for Finance and HR operations. Proficient in delivering training on Microsoft Copilot Studio, Python, R, SPSS and Advanced Excel.",
    "Experienced in curriculum development, curriculum mapping and coaching, with a strong focus on applying theory to real-world challenges. Committed to creating impactful learning experiences that enable learners to work confidently with complex data and make data-driven decisions. Research interests include Millennials and Gen Z."
  ],
  "youtubeUrl": "https://www.youtube.com/results?search_query=programming+for+beginners"
} as const;

export const resumeContent = {
  // Paste the Google Drive sharing link here. Set sharing to "Anyone with the link can view".
  url: "",
  button: "Resume",
  title: "Resume",
  description: "View or download Kiruba Nagini R's resume.",
  previewTitle: "Kiruba Nagini R's resume",
  download: "Download resume",
  downloadName: "Kiruba-Nagini-R-Resume.pdf",
  unavailable: "The resume is currently unavailable.",
};

export const homeImage = {
  "src": "/images/home-usa-professional-woman.jpg",
  "alt": "Smiling professional woman in a gray blazer sitting by a window",
  "experience": "14+ years of experience",
  "students": "Academia and academic leadership"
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
    "slug": "academics-and-people",
    "title": "Academics and People",
    "description": "My work covers curriculum development, curriculum mapping, coaching, leadership development and corporate training. I help educational institutions and organisations build structured learning experiences, strengthen professional capabilities and improve learning outcomes.",
    "skills": [
      {
        "slug": "curriculum-development",
        "title": "Curriculum Development",
        "pageTitle": "Designing Effective Learning Curricula",
        "introduction": "I support educational institutions in designing structured, industry-relevant curricula that connect academic concepts with practical skills and professional requirements.",
        "focus": [
          {
            "title": "Curriculum Design and Development",
            "detail": "Developing structured academic programmes with clearly defined learning objectives, subject areas, modules and practical learning activities."
          },
          {
            "title": "Industry-Oriented Curriculum",
            "detail": "Aligning academic content with current industry requirements, emerging technologies and professional skill expectations."
          },
          {
            "title": "Learning Outcomes and Assessment",
            "detail": "Establishing measurable learning outcomes and designing appropriate assessments to evaluate students' knowledge, practical abilities and overall progress."
          },
          {
            "title": "Practical and Experiential Learning",
            "detail": "Integrating projects, case studies, assignments, workshops and real-world problem-solving activities into academic programmes."
          },
          {
            "title": "Curriculum Review and Enhancement",
            "detail": "Evaluating existing curricula, identifying learning gaps and updating academic content to maintain relevance and effectiveness."
          }
        ],
        "related": [
          "curriculum-mapping",
          "coaching",
          "leadership-development",
          "corporate-training"
        ],
        "audience": "Educational institutions, universities, academic coordinators, faculty members and curriculum development teams."
      },
      {
        "slug": "curriculum-mapping",
        "title": "Curriculum Mapping",
        "pageTitle": "Connecting Learning Outcomes with Academic Programmes",
        "introduction": "I help institutions map academic programmes, learning objectives, course content and assessments to ensure structured and consistent learning progression.",
        "focus": [
          {
            "title": "Learning Outcome Mapping",
            "detail": "Connecting programme outcomes, course outcomes and individual learning objectives to create a clear academic framework."
          },
          {
            "title": "Course and Subject Alignment",
            "detail": "Mapping individual subjects, modules and topics against the expected competencies and skills of a programme."
          },
          {
            "title": "Assessment Mapping",
            "detail": "Aligning examinations, assignments, projects and practical assessments with defined learning outcomes."
          },
          {
            "title": "Skill Gap Identification",
            "detail": "Identifying missing competencies, overlapping content and areas that require improvements within the curriculum."
          },
          {
            "title": "Academic Programme Evaluation",
            "detail": "Reviewing curriculum structures to improve learning progression, academic consistency and industry relevance."
          }
        ],
        "related": [
          "curriculum-development",
          "coaching",
          "leadership-development",
          "corporate-training"
        ],
        "audience": "Universities, colleges, academic administrators, programme coordinators and faculty development teams."
      },
      {
        "slug": "coaching",
        "title": "Coaching",
        "pageTitle": "Professional Coaching and Individual Development",
        "introduction": "I provide structured coaching to help students, educators and professionals improve their technical knowledge, communication, problem-solving abilities and professional confidence.",
        "focus": [
          {
            "title": "Individual Skill Development",
            "detail": "Identifying individual strengths and development areas and creating structured learning paths."
          },
          {
            "title": "Technical and Professional Coaching",
            "detail": "Supporting learners in improving technical competencies, workplace skills and professional knowledge."
          },
          {
            "title": "Performance Improvement",
            "detail": "Helping individuals identify performance gaps and develop practical strategies to improve their effectiveness."
          },
          {
            "title": "Career Development Guidance",
            "detail": "Providing guidance on career pathways, professional skill development, interview preparation and career readiness."
          },
          {
            "title": "Continuous Learning and Feedback",
            "detail": "Using regular feedback, progress reviews and practical activities to support continuous improvement."
          }
        ],
        "related": [
          "curriculum-development",
          "curriculum-mapping",
          "leadership-development",
          "corporate-training"
        ],
        "audience": "Students, graduates, working professionals, educators and individuals seeking professional development."
      },
      {
        "slug": "leadership-development",
        "title": "Leadership Development",
        "pageTitle": "Developing Effective Leaders and Teams",
        "introduction": "I focus on developing leadership capabilities through structured learning, professional coaching and practical activities that strengthen decision-making, communication and team management.",
        "focus": [
          {
            "title": "Leadership Fundamentals",
            "detail": "Understanding leadership principles, responsibilities, leadership styles and organisational expectations."
          },
          {
            "title": "Strategic Thinking and Decision-Making",
            "detail": "Developing the ability to analyse situations, evaluate alternatives and make informed decisions."
          },
          {
            "title": "Team Management and Collaboration",
            "detail": "Building effective teams through communication, delegation, collaboration and conflict management."
          },
          {
            "title": "Communication and Influence",
            "detail": "Strengthening professional communication, presentation skills, interpersonal relationships and stakeholder engagement."
          },
          {
            "title": "Change and Performance Management",
            "detail": "Understanding organisational change, team performance evaluation and continuous improvement strategies."
          }
        ],
        "related": [
          "coaching",
          "corporate-training",
          "curriculum-development",
          "curriculum-mapping"
        ],
        "audience": "Emerging leaders, managers, team leads, academic leaders, entrepreneurs and working professionals."
      },
      {
        "slug": "corporate-training",
        "title": "Corporate Training",
        "pageTitle": "Building Skills for Modern Workplaces",
        "introduction": "I deliver structured corporate training programmes that help organisations strengthen employee capabilities, improve workplace productivity and adapt to changing business and technology requirements.",
        "focus": [
          {
            "title": "Technical Skill Development",
            "detail": "Providing training in programming, data analytics, artificial intelligence, business intelligence and other relevant technologies."
          },
          {
            "title": "Professional Skill Development",
            "detail": "Improving communication, collaboration, presentation, problem-solving and workplace effectiveness."
          },
          {
            "title": "Role-Based Training",
            "detail": "Designing learning programmes based on employee responsibilities, business functions and organisational requirements."
          },
          {
            "title": "Practical and Project-Based Learning",
            "detail": "Integrating hands-on exercises, real-world case studies, practical assignments and workplace scenarios."
          },
          {
            "title": "Training Evaluation and Performance",
            "detail": "Evaluating participant progress through assessments, feedback, practical demonstrations and learning outcomes."
          }
        ],
        "related": [
          "coaching",
          "leadership-development",
          "curriculum-development",
          "curriculum-mapping"
        ],
        "audience": "Corporates, organisations, HR departments, L&D teams, managers and employees."
      }
    ]
  },
  {
    "slug": "ai-and-analytics",
    "title": "AI and Analytics",
    "description": "I deliver training in data analytics, machine learning and artificial intelligence, helping students and professionals develop practical technical skills, understand intelligent systems and apply data-driven approaches to real-world business challenges.",
    "skills": [
      {
        "slug": "building-agents-for-finance-and-hr-operations",
        "title": "Building Agents for Finance and HR Operations",
        "pageTitle": "Building Intelligent Agents for Finance and HR Operations",
        "introduction": "I help students and professionals understand how AI-powered agents can automate business workflows, process information and support decision-making across finance and human resource operations.",
        "focus": [
          {
            "title": "AI Agent Fundamentals",
            "detail": "Understanding intelligent agents, their architecture, reasoning capabilities, tools, memory and interaction with external systems."
          },
          {
            "title": "Finance Process Automation",
            "detail": "Exploring AI applications in financial reporting, invoice processing, expense management, financial data analysis and compliance workflows."
          },
          {
            "title": "HR Process Automation",
            "detail": "Building intelligent workflows for recruitment assistance, employee onboarding, resume screening, employee queries and HR documentation."
          },
          {
            "title": "Agent Development and Integration",
            "detail": "Understanding how to design AI agents using large language models, APIs, databases, automation tools and external knowledge sources."
          },
          {
            "title": "Workflow Automation and Decision Support",
            "detail": "Developing AI-powered solutions that streamline repetitive tasks, retrieve relevant information and assist business teams in making informed decisions."
          }
        ],
        "related": [
          "artificial-intelligence",
          "natural-language-processing",
          "machine-learning-algorithms",
          "deep-learning",
          "statistics"
        ],
        "audience": "Students, finance professionals, HR professionals, business analysts, technology enthusiasts and working professionals."
      },
      {
        "slug": "machine-learning-algorithms",
        "title": "Machine Learning Algorithms",
        "pageTitle": "Understanding Machine Learning Algorithms",
        "introduction": "I provide practical training in machine learning algorithms, helping learners understand how computers identify patterns, learn from data and generate predictions to solve real-world problems.",
        "focus": [
          {
            "title": "Machine Learning Fundamentals",
            "detail": "Understanding machine learning concepts, learning approaches, model development and the complete machine learning lifecycle."
          },
          {
            "title": "Supervised Learning Algorithms",
            "detail": "Exploring regression and classification algorithms such as Linear Regression, Logistic Regression, Decision Trees, Random Forest and Support Vector Machines."
          },
          {
            "title": "Unsupervised Learning Algorithms",
            "detail": "Understanding clustering and dimensionality reduction techniques, including K-Means, Hierarchical Clustering and Principal Component Analysis."
          },
          {
            "title": "Model Training and Evaluation",
            "detail": "Learning data preprocessing, feature engineering, model training, testing, validation and performance evaluation using appropriate metrics."
          },
          {
            "title": "Real-World Machine Learning Applications",
            "detail": "Applying machine learning techniques to predictive analytics, customer segmentation, fraud detection, recommendation systems and business forecasting."
          }
        ],
        "related": [
          "deep-learning",
          "statistics",
          "artificial-intelligence",
          "natural-language-processing",
          "building-agents-for-finance-and-hr-operations"
        ],
        "audience": "Students, aspiring data scientists, data analysts, software developers and professionals interested in predictive analytics."
      },
      {
        "slug": "deep-learning",
        "title": "Deep Learning",
        "pageTitle": "Exploring Deep Learning and Neural Networks",
        "introduction": "I deliver practical training in deep learning, focusing on neural network architectures and advanced learning techniques used to solve complex problems involving images, text and large-scale datasets.",
        "focus": [
          {
            "title": "Neural Network Fundamentals",
            "detail": "Understanding artificial neurons, network architecture, activation functions, forward propagation and backpropagation."
          },
          {
            "title": "Deep Neural Networks",
            "detail": "Exploring multilayer neural networks, optimisation techniques, loss functions and model training processes."
          },
          {
            "title": "Convolutional Neural Networks",
            "detail": "Learning CNN architectures and their applications in image classification, object recognition and computer vision."
          },
          {
            "title": "Recurrent Neural Networks",
            "detail": "Understanding sequential data processing using RNNs, LSTMs and related architectures for time-series and language applications."
          },
          {
            "title": "Deep Learning Frameworks and Applications",
            "detail": "Working with frameworks such as TensorFlow and PyTorch to develop, train and evaluate deep learning models."
          }
        ],
        "related": [
          "machine-learning-algorithms",
          "artificial-intelligence",
          "natural-language-processing",
          "statistics"
        ],
        "audience": "Students, aspiring AI engineers, data scientists, machine learning engineers and technology professionals."
      },
      {
        "slug": "natural-language-processing",
        "title": "Natural Language Processing",
        "pageTitle": "Building Intelligent Language Processing Systems",
        "introduction": "I provide training in Natural Language Processing, helping learners understand how computers process, analyse and interpret human language to build intelligent text-based applications.",
        "focus": [
          {
            "title": "NLP Fundamentals and Text Preprocessing",
            "detail": "Understanding text cleaning, tokenisation, stop-word removal, stemming, lemmatisation and text normalisation."
          },
          {
            "title": "Text Representation Techniques",
            "detail": "Exploring Bag of Words, TF-IDF, Word Embeddings and other techniques used to convert textual information into numerical representations."
          },
          {
            "title": "Text Classification and Sentiment Analysis",
            "detail": "Developing models for sentiment detection, spam classification, customer feedback analysis and document categorisation."
          },
          {
            "title": "Advanced NLP Techniques",
            "detail": "Understanding sequence modelling, attention mechanisms, transformer architectures and language model fundamentals."
          },
          {
            "title": "Real-World NLP Applications",
            "detail": "Building practical applications such as chatbots, document classification systems, information extraction, text summarisation and intelligent search."
          }
        ],
        "related": [
          "artificial-intelligence",
          "machine-learning-algorithms",
          "deep-learning",
          "building-agents-for-finance-and-hr-operations"
        ],
        "audience": "Students, data scientists, AI engineers, software developers and professionals interested in language-based AI applications."
      },
      {
        "slug": "artificial-intelligence",
        "title": "Artificial Intelligence",
        "pageTitle": "Understanding Artificial Intelligence and Intelligent Systems",
        "introduction": "I deliver training in artificial intelligence, helping learners understand intelligent technologies, explore AI methodologies and develop applications that support automation, problem-solving and decision-making.",
        "focus": [
          {
            "title": "AI Fundamentals",
            "detail": "Understanding artificial intelligence concepts, intelligent systems, AI approaches and the evolution of AI technologies."
          },
          {
            "title": "Search and Problem-Solving Techniques",
            "detail": "Exploring search algorithms, knowledge representation, logical reasoning and problem-solving methods used in intelligent systems."
          },
          {
            "title": "Generative AI and Large Language Models",
            "detail": "Understanding generative AI, LLM fundamentals, prompt engineering, AI-powered applications and conversational systems."
          },
          {
            "title": "AI Applications and Automation",
            "detail": "Exploring intelligent automation across business operations, finance, healthcare, education and other industries."
          },
          {
            "title": "AI Solution Development",
            "detail": "Understanding how to integrate AI models, APIs, databases and application frameworks to develop practical AI-powered solutions."
          }
        ],
        "related": [
          "machine-learning-algorithms",
          "deep-learning",
          "natural-language-processing",
          "building-agents-for-finance-and-hr-operations",
          "statistics"
        ],
        "audience": "Students, developers, business professionals, aspiring AI engineers and technology enthusiasts."
      },
      {
        "slug": "statistics",
        "title": "Statistics",
        "pageTitle": "Statistical Thinking for Data-Driven Decisions",
        "introduction": "I provide training in statistics and statistical analysis, helping learners understand data distributions, identify meaningful patterns and apply statistical methods to support evidence-based decisions.",
        "focus": [
          {
            "title": "Descriptive Statistics",
            "detail": "Understanding measures of central tendency, dispersion, frequency distributions and data summarisation."
          },
          {
            "title": "Probability and Probability Distributions",
            "detail": "Learning probability fundamentals, conditional probability, Bayes' theorem and distributions such as Normal, Binomial and Poisson."
          },
          {
            "title": "Inferential Statistics",
            "detail": "Understanding sampling techniques, population estimation, confidence intervals and hypothesis testing."
          },
          {
            "title": "Correlation and Regression Analysis",
            "detail": "Exploring relationships between variables, correlation analysis, simple linear regression and multiple regression."
          },
          {
            "title": "Statistical Applications in Analytics",
            "detail": "Applying statistical methods to business analytics, forecasting, experimentation, research and machine learning model evaluation."
          }
        ],
        "related": [
          "machine-learning-algorithms",
          "artificial-intelligence",
          "deep-learning",
          "natural-language-processing"
        ],
        "audience": "Students, researchers, data analysts, aspiring data scientists, business professionals and academic professionals."
      }
    ]
  },
  {
    "slug": "tools",
    "title": "Tools",
    "description": "I provide hands-on training in analytical, statistical and programming tools that help learners work with data, perform advanced analysis, automate processes and develop practical solutions for academic and business applications.",
    "skills": [
      {
        "slug": "microsoft-copilot-studio",
        "title": "Microsoft Copilot Studio",
        "pageTitle": "Building AI Assistants with Microsoft Copilot Studio",
        "introduction": "I provide practical training in Microsoft Copilot Studio, helping learners design, configure and deploy intelligent conversational agents that automate business processes and improve organisational productivity.",
        "focus": [
          {
            "title": "Copilot Studio Fundamentals",
            "detail": "Understanding the platform, its capabilities, conversational agents and the process of building AI-powered assistants."
          },
          {
            "title": "Agent Design and Configuration",
            "detail": "Creating agents, defining instructions, configuring knowledge sources and designing conversational experiences."
          },
          {
            "title": "Topics and Conversational Workflows",
            "detail": "Developing conversational topics, defining triggers, managing user interactions and creating structured dialogue flows."
          },
          {
            "title": "Knowledge Sources and Integrations",
            "detail": "Connecting agents with organisational information, Microsoft services, external data sources and business applications."
          },
          {
            "title": "Agent Deployment and Automation",
            "detail": "Publishing agents, testing conversational performance and integrating automated workflows using Power Automate."
          }
        ],
        "related": [
          "artificial-intelligence",
          "building-agents-for-finance-and-hr-operations",
          "natural-language-processing",
          "python"
        ],
        "audience": "Students, business professionals, automation specialists, IT professionals, HR teams and corporate employees."
      },
      {
        "slug": "advanced-excel",
        "title": "Advanced Excel",
        "pageTitle": "Advanced Excel for Data Analysis and Reporting",
        "introduction": "I deliver practical training in Advanced Excel, helping learners organise data, perform complex calculations, automate reporting and generate meaningful business insights through spreadsheet-based analysis.",
        "focus": [
          {
            "title": "Advanced Excel Formulas and Functions",
            "detail": "Working with IF, SUMIFS, COUNTIFS, XLOOKUP, INDEX, MATCH, nested formulas and logical functions."
          },
          {
            "title": "Data Cleaning and Management",
            "detail": "Using data validation, conditional formatting, text functions, duplicate removal and structured data management techniques."
          },
          {
            "title": "Lookup and Reference Functions",
            "detail": "Applying VLOOKUP, HLOOKUP, XLOOKUP, INDEX-MATCH and dynamic reference techniques to retrieve and connect information."
          },
          {
            "title": "Pivot Tables and Data Analysis",
            "detail": "Creating Pivot Tables, Pivot Charts, interactive reports, slicers and analytical summaries for business datasets."
          },
          {
            "title": "Excel Automation and Dashboards",
            "detail": "Exploring macros, VBA fundamentals, dashboard creation and automated reporting workflows."
          }
        ],
        "related": [
          "statistics",
          "python",
          "r",
          "spss"
        ],
        "audience": "Students, finance professionals, accountants, business analysts, data analysts and working professionals."
      },
      {
        "slug": "spss",
        "title": "SPSS",
        "pageTitle": "Statistical Analysis and Research with SPSS",
        "introduction": "I provide practical training in SPSS, helping learners perform statistical analysis, interpret research data and generate meaningful insights for academic, business and research applications.",
        "focus": [
          {
            "title": "SPSS Fundamentals and Data Management",
            "detail": "Understanding the SPSS interface, variable definitions, data entry, importing datasets and organising research data."
          },
          {
            "title": "Descriptive Statistical Analysis",
            "detail": "Performing frequency analysis, descriptive statistics, cross-tabulation and graphical data representation."
          },
          {
            "title": "Hypothesis Testing",
            "detail": "Applying independent and paired sample t-tests, chi-square tests, ANOVA and other statistical testing techniques."
          },
          {
            "title": "Correlation and Regression Analysis",
            "detail": "Analysing relationships between variables using correlation, linear regression and multiple regression techniques."
          },
          {
            "title": "Research Data Interpretation and Reporting",
            "detail": "Interpreting statistical outputs, understanding significance levels and preparing structured research reports."
          }
        ],
        "related": [
          "statistics",
          "r",
          "advanced-excel",
          "python"
        ],
        "audience": "Research scholars, postgraduate students, academic professionals, business researchers and data analysts."
      },
      {
        "slug": "r",
        "title": "R",
        "pageTitle": "Statistical Computing and Data Analytics with R",
        "introduction": "I deliver training in R programming, helping learners perform statistical computing, data manipulation, visualisation and analytical modelling for research and business applications.",
        "focus": [
          {
            "title": "R Programming Fundamentals",
            "detail": "Understanding R syntax, variables, data types, operators, control structures, functions and programming fundamentals."
          },
          {
            "title": "Data Manipulation and Processing",
            "detail": "Working with vectors, matrices, lists, data frames and packages such as dplyr and tidyr to clean and transform datasets."
          },
          {
            "title": "Statistical Analysis",
            "detail": "Applying descriptive statistics, probability distributions, hypothesis testing, correlation and regression analysis."
          },
          {
            "title": "Data Visualisation",
            "detail": "Creating meaningful visualisations using ggplot2, including bar charts, histograms, scatter plots and analytical graphics."
          },
          {
            "title": "Statistical Modelling and Applications",
            "detail": "Developing regression models, performing exploratory data analysis and applying machine learning techniques using R."
          }
        ],
        "related": [
          "statistics",
          "spss",
          "advanced-excel",
          "python",
          "machine-learning-algorithms"
        ],
        "audience": "Students, researchers, statisticians, data analysts, academic professionals and aspiring data scientists."
      },
      {
        "slug": "python",
        "title": "Python",
        "pageTitle": "Python Programming for Data Science and AI",
        "introduction": "I provide comprehensive Python training, helping learners develop programming fundamentals and apply Python to data analysis, automation, machine learning and artificial intelligence.",
        "focus": [
          {
            "title": "Python Programming Fundamentals",
            "detail": "Learning variables, data types, operators, conditional statements, loops, functions and core programming concepts."
          },
          {
            "title": "Data Structures and Object-Oriented Programming",
            "detail": "Understanding lists, tuples, dictionaries, sets, classes, objects, inheritance and reusable programming structures."
          },
          {
            "title": "Data Analysis and Visualisation",
            "detail": "Using NumPy, Pandas, Matplotlib and Seaborn to process datasets, perform exploratory analysis and create meaningful visualisations."
          },
          {
            "title": "Machine Learning and AI Development",
            "detail": "Working with Scikit-learn and understanding model development, predictive analytics, classification, regression and clustering."
          },
          {
            "title": "Automation and Real-World Applications",
            "detail": "Building practical Python applications for data processing, workflow automation, API integration and AI-powered solutions."
          }
        ],
        "related": [
          "machine-learning-algorithms",
          "deep-learning",
          "natural-language-processing",
          "artificial-intelligence",
          "statistics",
          "building-agents-for-finance-and-hr-operations"
        ],
        "audience": "Beginners, students, graduates, aspiring programmers, data analysts, data scientists and working professionals."
      }
    ]
  }
] as const;

export const profileStats = [
  {
    "id": "courses",
    "value": 0,
    "suffix": "",
    "label": "Available courses"
  },
  {
    "id": "workshops",
    "value": 14,
    "suffix": "+",
    "label": "Years in academia and academic leadership"
  }
] as const;

export const expertiseDetailsContent = {
  "view": "View details",
  "approach": "Focus",
  "topics": "Topics",
  "related": "Related topics",
  "audience": "Who it is for",
  "contact": "Get in touch",
  "back": "Back to expertise",
};

export function findExpertiseTopic(slug: string) {
  for (const area of expertise) {
    if (area.slug === slug) {
      return {
        kind: "area" as const,
        slug: area.slug,
        title: area.title,
        pageTitle: area.title,
        description: area.description,
        introduction: area.description,
        area,
        skill: null,
      };
    }
    const skill = area.skills.find((item) => item.slug === slug);
    if (skill) {
      return {
        kind: "skill" as const,
        slug: skill.slug,
        title: skill.title,
        pageTitle: skill.pageTitle,
        description: skill.introduction,
        introduction: skill.introduction,
        area,
        skill,
      };
    }
  }
  return undefined;
}

export function resolveExpertiseTopics(slugs: readonly string[]) {
  return slugs.flatMap((slug) => {
    const topic = findExpertiseTopic(slug);
    return topic?.kind === "skill" ? [{ slug: topic.slug, title: topic.title }] : [];
  });
}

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
    "year": "Dec 2026 - Present",
    "title": "Leadership Development Consultant, Freelance",
    "detail": "Dec 2026 - Present"
  },
  {
    "year": "Sep 2022 - Present",
    "title": "Professor of Practice, Data Analytics, Miles Education",
    "detail": "Sep 2022 - Present"
  },
  {
    "year": "Feb 2021 - Sep 2022",
    "title": "COO and Senior Academic Advisor, Institute of Artificial Intelligence, Chennai",
    "detail": "Feb 2021 - Sep 2022"
  },
  {
    "year": "Aug 2020 - Oct 2020",
    "title": "Academic Associate (part-time), Middlesex University, UK",
    "detail": "Aug 2020 - Oct 2020"
  },
  {
    "year": "Mar 2018 - Apr 2018",
    "title": "HR and Operations Intern, Exeter Premedia Services",
    "detail": "Mar 2018 - Apr 2018"
  },
  {
    "year": "May 2017 - Jun 2017",
    "title": "HR Intern, Hyundai Motor India",
    "detail": "May 2017 - Jun 2017"
  },
  {
    "year": "Jul 2010 - Jan 2013",
    "title": "Assistant Professor, Dhanalakshmi Srinivasan Engineering College",
    "detail": "Jul 2010 - Jan 2013"
  },
  {
    "year": "Jun 2007 - Jan 2008",
    "title": "Lecturer, KSR College of Arts and Science",
    "detail": "Jun 2007 - Jan 2008"
  },
  {
    "year": "Jun 2004 - Apr 2007",
    "title": "Lecturer, Jairam Arts & Science College",
    "detail": "Jun 2004 - Apr 2007"
  }
] as const;

export const credentials = [
  {
    "kind": "partnership",
    "year": "24 November 2026 to 23 November 2028",
    "title": "Authorised Affiliate Partner, British Learning",
    "detail": "Authorised Affiliate Partner for India and Nepal. I guide students seeking admission to British Learning's online education programmes. Course fees are paid by students directly on the website. Membership No: BL-AFF-084. Validity: 24 November 2026 to 23 November 2028.",
    "venue": "British Learning",
    "logoSrc": "/images/logos/british-learning-logo.webp",
    "logoAlt": "British Learning logo",
    "linkLabel": "Explore programmes",
    "linkUrl": "https://www.britishlearning.uk"
  },
  {
    "kind": "talk",
    "year": "",
    "title": "The Metamorphosis of Automation to Artificial Intelligence",
    "detail": "International Conference, St. Agnes College, Mangaluru",
    "venue": "St. Agnes College, Mangaluru",
    "logoSrc": "/images/logos/st-agnes-college-logo.png",
    "logoAlt": "St. Agnes College, Mangaluru logo",
    "linkLabel": "",
    "linkUrl": ""
  },
  {
    "kind": "talk",
    "year": "",
    "title": "Power Talk on Cloud Computing",
    "detail": "Gnanam School of Business",
    "venue": "Gnanam School of Business",
    "logoSrc": "/images/logos/gnanam-school-of-business-logo.png",
    "logoAlt": "Gnanam School of Business logo",
    "linkLabel": "",
    "linkUrl": ""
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
  "description": "I have a research interest in Millennials and Gen Z.",
  "authors": "Author(s)",
  "subject": "Subject area",
  "keywords": "Keywords",
  "abstract": "Citation",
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

export const researchPapers: ResearchPaper[] = [
  {
    "title": "A Proposal on Developing a 360° Agile Organizational Structure by Superimposing Matrix Organizational Structure with Cross-functional Teams",
    "authors": "Kiruba Nagini R., S. Uma Devi, Sayed Mohamed",
    "subject": "Organizational Structure",
    "keywords": [
      "360° Agile Organizational Structure",
      "Matrix Organizational Structure",
      "Cross-functional Teams"
    ],
    "abstract": "Kiruba Nagini R., S. Uma Devi, Sayed Mohamed. Management and Labour Studies, 45(3), 270-294, 2020.",
    "publication": {
      "status": "Published",
      "journal": "Management and Labour Studies",
      "year": "2020",
      "volume": "45(3), 270-294",
      "doi": "10.1177/0258042X20922108"
    },
    "url": "https://doi.org/10.1177/0258042X20922108"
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
  expertiseEyebrow: "Expertise & Training",
  expertiseTitle: "Expertise & Training Portfolio",
  expertise: "Academics and People, AI and Analytics, and Tools.",
  expertiseListLabel: "Expertise topics",
  achievements: "Over 14 years in academia and academic leadership.",
  achievementsTitle: "Experience, partnership and talks.",
  achievementsHeading: "Experience",
  credentialsHeading: "Partnership and talks",
  partnershipHeading: "Partnership",
  talksHeading: "Talks",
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
  metaTitle: "Admin — Kiruba Nagini R",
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

export const educationContent = {
  button: "Education",
  title: "Education",
  description: "Academic qualifications, certifications and professional credentials.",
  close: "Close",
} as const;

export const education = [
  {
    year: "Jan 2024 – Feb 2024",
    completedYear: "2024",
    credential: "Certified ESG Professional",
    institution: "Swiss Learning Exchange",
    description:
      "Professional certification in Sustainability and ESG, recognising formal training in environmental, social and governance practice.",
  },
  {
    year: "2019 – May 2027",
    completedYear: "2027",
    credential: "Ph.D.",
    institution: "Department of Management Studies, Pondicherry Central University",
    description:
      "Doctoral research on Sustainability and ESG Practices supporting Stakeholders' satisfaction at New Mangalore Port Authority. Related skills include Predictive Modeling and Operations Management.",
  },
  {
    year: "2019",
    completedYear: "2019",
    credential: "UGC NET, Management",
    institution: "National Testing Agency, India",
    description:
      "Cleared the University Grants Commission National Eligibility Test in Management.",
  },
  {
    year: "2018",
    completedYear: "2018",
    credential: "UGC NET, Labour Laws",
    institution: "National Testing Agency",
    description: "Cleared the NTA UGC NET in Labour Laws in December 2018.",
  },
  {
    year: "2016 – 2018",
    completedYear: "2018",
    credential: "NLP Masters",
    institution: "IIPE, Canada",
    description:
      "Master's programme in NLP, covering Life Skills Training, Coaching and Counseling.",
  },
  {
    year: "2016 – 2018",
    completedYear: "2018",
    credential: "Master of Business Administration",
    institution: "Pondicherry University",
    description:
      "MBA with a focus on Business Administration and Management.",
  },
  {
    year: "2000 – 2003",
    completedYear: "2003",
    credential: "Master of Computer Applications",
    institution: "Pondicherry Engineering College",
    description:
      "MCA in Computer Software Technology, completed with a grade of 7.87/10. Skills include SQL.",
  },
] as const;

export const aboutContent = {
  "title": "About me",
  "facts": [
    {
      "label": "Location",
      "value": "Bengaluru, India"
    },
    {
      "label": "Experience",
      "value": "Over 14 years in academia and academic leadership"
    },
    {
      "label": "Pronouns",
      "value": "She/Her"
    }
  ],
  "statsTitle": "At a glance",
  "experienceTitle": "Professional experience",
  "experience": [
    {
      "period": "Dec 2026 - Present",
      "role": "Leadership Development Consultant",
      "organisation": "Freelance",
      "detail": ""
    },
    {
      "period": "Sep 2022 - Present",
      "role": "Professor of Practice, Data Analytics",
      "organisation": "Miles Education",
      "detail": ""
    },
    {
      "period": "Feb 2021 - Sep 2022",
      "role": "COO and Senior Academic Advisor",
      "organisation": "Institute of Artificial Intelligence, Chennai",
      "detail": ""
    },
    {
      "period": "Aug 2020 - Oct 2020",
      "role": "Academic Associate (part-time)",
      "organisation": "Middlesex University, UK",
      "detail": ""
    },
    {
      "period": "Mar 2018 - Apr 2018",
      "role": "HR and Operations Intern",
      "organisation": "Exeter Premedia Services",
      "detail": ""
    },
    {
      "period": "May 2017 - Jun 2017",
      "role": "HR Intern",
      "organisation": "Hyundai Motor India",
      "detail": ""
    },
    {
      "period": "Jul 2010 - Jan 2013",
      "role": "Assistant Professor",
      "organisation": "Dhanalakshmi Srinivasan Engineering College",
      "detail": ""
    },
    {
      "period": "Jun 2007 - Jan 2008",
      "role": "Lecturer",
      "organisation": "KSR College of Arts and Science",
      "detail": ""
    },
    {
      "period": "Jun 2004 - Apr 2007",
      "role": "Lecturer",
      "organisation": "Jairam Arts & Science College",
      "detail": ""
    }
  ],
  "skillsTitle": "Expertise",
  "skills": []
} as const;

export const contactContent = {
  "detailsTitle": "Contact information",
  "linkedinUrl": "https://www.linkedin.com/in/kirubanagini/",
  "linkedinLogoLabel": "Kiruba Nagini R on LinkedIn (opens in a new tab)",
  "items": [
    {
      "id": "mail",
      "label": "Mail",
      "value": "kirubanagini@gmail.com",
      "href": "mailto:kirubanagini@gmail.com",
      "redirectLabel": "Email Kiruba Nagini R at kirubanagini@gmail.com"
    },
    {
      "id": "contact",
      "label": "Contact",
      "value": "Send a message",
      "href": "/#contact-form",
      "redirectLabel": "Open the contact form"
    },
    {
      "id": "linkedin",
      "label": "LinkedIn",
      "value": "https://www.linkedin.com/in/kirubanagini/",
      "href": "https://www.linkedin.com/in/kirubanagini/",
      "redirectLabel": "Kiruba Nagini R on LinkedIn (opens in a new tab)"
    },
    {
      "id": "location",
      "label": "Location",
      "value": "Bengaluru, India",
      "href": "",
      "redirectLabel": "Bengaluru, India"
    }
  ],
  "servicesTitle": "How we can work together",
  "services": [
    "Data analytics and artificial intelligence training",
    "Leadership Development",
    "Corporate Training"
  ],
  "response": "",
  "faqTitle": "Frequently asked questions"
} as const;

export const contactFaqs = [] as const;

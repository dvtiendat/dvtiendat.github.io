type Publication = {
  id: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  authors?: string[];
  venue?: string;
  year?: number;
  links?: { label: string; url: string }[];
};

const publications: Publication[] = [
  {
    id: "contra-kd",
    title: "CONTRA-KD: Continuous Trajectory Alignment for Knowledge Distillation",
    authors: ["Dat Dao*", "Bach Phan*", "Linh Ngo Van", "Duc Anh Nguyen", "Thanh Hong Nguyen"],
    venue: "Accepted at ICLR",
    year: 2027,
    image: {
      src: "/contra-flow.png",
      alt: "Intermediate trajectories guide student representations toward the teacher trajectory.",
    },
    description: "We train a student model to follow a teacher’s representations in stages, using rectified flow to learn the intermediate steps.",
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=eVSsYh5zKy" }],
  },
  {
    id: "vlm-survey",
    title: "A Survey on Knowledge Distillation of Vision-Language Models",
    authors: [
      "Hoang Tran Vuong*", "Dat Dao*", "Pham Khanh Chi*", "Minh-Phuc Truong*",
      "Quyen Tran", "Linh Ngo Van", "Thien Huu Nguyen", "Thanh-Toan Do", "Trung Le",
    ],
    venue: "Findings of EMNLP",
    image: {
      src: "/vlm-taxonomy.png",
      alt: "Taxonomy of knowledge distillation methods for vision-language models.",
    },
    year: 2026,
    description: "We compare what students learn from vision-language teachers, how much access they need to the teacher, and how differences in model architecture affect transfer.",
    links: [{ label: "ACL Anthology", url: "https://aclanthology.org/2026.findings-emnlp.180/" }],
  },
  {
    id: "lm-survey",
    title: "Knowledge Distillation for Language Models: A Survey of Training Contexts and Supervision",
    authors: [
      "Hoang Tran Vuong*", "Quoc Phong Dao*", "Dat Dao*", "Chi Khanh Pham*",
      "Minh-Phuc Truong*", "Tien-Phat Nguyen*", "Quyen Tran", "Minh Le", "Linh Ngo Van",
      "Ngoc-Thanh Dinh", "Son N. Tran", "Dimitris Metaxas", "Thien Huu Nguyen", "Trung Le",
    ],
    venue: "Preprint",
    image: {
      src: "/lm-taxonomy.png",
      alt: "Taxonomy of training contexts and supervision in language model distillation.",
    },
    year: 2026,
    description: "We examine how the source of a language model’s training contexts shapes the feedback it receives and what it learns from its teacher.",
    links: [{ label: "alphaXiv", url: "https://www.alphaxiv.org/abs/2611.language-model-distillation-training-contexts" }],
  },
];

export const siteConfig = {
  name: "Dat Dao",
  title: "AI Researcher",
  affiliation: "Center for AI Research, VinUniversity",
  description: "Dat Dao studies efficient post-training of foundation models, with a focus on knowledge distillation, reasoning, and safety.",
  resume: "/Dat_Dao_Resume.pdf",
  accentColor: "#13704c",
  social: {
    email: "dvtiendat.work@gmail.com",
    linkedin: "https://linkedin.com/in/dvtiendatwork",
    github: "https://github.com/dvtiendat",
  },
  news: [
    {
      date: "2026-12-16",
      icon: "🎉",
      label: "CONTRA-KD",
      href: "#contra-kd",
      detail: "was accepted at ICLR 2027!",
    },
    {
      date: "2026-11-13",
      icon: "📄",
      label: "Our survey on language model distillation",
      href: "#lm-survey",
      detail: "is out as a preprint!",
    },
    {
      date: "2026-10-27",
      icon: "🛠️",
      prefix: "Created",
      label: "LM-KD",
      href: "https://github.com/phongdq25/LM-KD",
      detail: "— a toolkit for language model distillation.",
    },
    {
      date: "2026-09-27",
      icon: "🎓",
      prefix: "Officially graduated from",
      label: "Hanoi University of Science and Technology (HUST)",
      href: "#education",
      detail: "with a B.S. in Data Science and Artificial Intelligence!",
    },
    {
      date: "2026-08-21",
      icon: "🎉",
      label: "Our survey of vision-language model distillation",
      href: "#vlm-survey",
      detail: "was accepted to Findings of EMNLP 2026!",
    },
    {
      date: "2026-08-01",
      icon: "🔬",
      prefix: "Joined",
      label: "VinUniversity’s Center for AI Research (CAIR)",
      href: "#experience",
      detail: "as an AI Researcher!",
    },
    {
      date: "2026-03-17",
      icon: "📚",
      prefix: "Created",
      label: "Awesome Knowledge Distillation of VLMs",
      href: "https://github.com/HoangTran223/Awesome-Knowledge-Distillation-of-VLMs",
      detail: "— a collection of papers and resources for our survey.",
    },
  ],
  publications,
  ongoingResearch: [
    {
      title: "Contextual Attention Transport (CAT) for LLM Reasoning",
      description: "When a teacher model can see a reference solution, which parts should it focus on? CAT shifts the teacher’s attention toward steps most closely tied to the question. This project investigates how that shift changes the feedback students receive as they work through a problem.",
      image: {
        src: "/cat-overview.png",
        alt: "A student generates a solution. The CAT teacher redistributes attention across reference tokens while keeping total reference attention fixed.",
      },
    },
    {
      title: "Self-Distillation for LLM Safety",
      description: "This project explores whether language models can learn from their own mistakes by comparing unsafe responses with safer alternatives to the same prompts. The goal is to improve safety while keeping the model helpful on benign requests.",
    },
  ],
  openSource: [
    {
      title: "LM-KD: Language Model Distillation Toolkit",
      url: "https://github.com/phongdq25/LM-KD",
      image: { src: "/lm-kd.svg", alt: "Taxonomy of language model distillation methods" },
      description: "A toolkit with 49+ baselines across seven scenarios, including on-policy self-distillation, cross-tokenizer distillation, and reasoning distillation.",
    },
    {
      title: "Awesome Knowledge Distillation of VLMs",
      url: "https://github.com/HoangTran223/Awesome-Knowledge-Distillation-of-VLMs",
      image: { src: "/vlm-knowledge-type.jpg", alt: "Response, feature, and relation distillation in vision-language models" },
      description: "A curated collection of papers, methods, and resources on vision-language model distillation, organized by the taxonomy from our EMNLP 2026 survey.",
    },
  ],
  experience: [
    {
      company: "Center for AI Research, VinUniversity",
      title: "AI Researcher",
      dateRange: "Aug 2026 – Present",
      advisors: [
        { name: "Prof. Ngoc-Thanh Dinh", url: "https://scholar.google.com/citations?user=Gn4f1boAAAAJ" },
      ],
      bullets: [
        "Study how training contexts, information available only to the teacher, and teacher behavior affect student learning in on-policy distillation.",
        "Design controlled experiments to compare how teachers guide students through mathematical reasoning problems.",
      ],
    },
    {
      company: "DreamAI Research",
      title: "Undergraduate Researcher",
      advisors: [
        { name: "Dr. Linh Ngo Van", url: "https://scholar.google.com/citations?user=tZ78MoQAAAAJ&hl=en" },
        { name: "Prof. Trung Le", url: "https://scholar.google.com/citations?user=gysdMxwAAAAJ" },
      ],
      bullets: [
        "Proposed CONTRA-KD, which uses rectified flow and a progressive curriculum to align intermediate representations across language models.",
        "Compared CONTRA-KD with other distillation methods across model pairs, including models with different tokenizers, with modest computational overhead.",
        "Initiated and co-led a survey of vision-language model distillation and co-authored a survey of training contexts and supervision in language model distillation.",
      ],
    },
    {
      company: "CMC Telecom",
      title: "AI Engineer",
      dateRange: "Feb 2026 – Present",
      bullets: [
        "Design and build an enterprise platform for creating AI agents, including how agents run, use tools and skills, and adapt over time.",
        "Lead research and development on agent safety and security, including safeguards for tool use and execution.",
        "Improved answer accuracy from 57% to 90% on a curated set of over 900 questions while keeping latency comparable.",
      ],
    },
    {
      company: "Viettel Telecom",
      title: "AI Engineer",
      dateRange: "Jan 2025 – Feb 2026",
      bullets: [
        "Partnered with KT Corporation in South Korea to build a backend for 13 configurable agents and a dynamic intent router that achieved over 95% accuracy on core intents.",
        "Optimized how agents assembled context and generated responses to improve reliability and inference efficiency.",
        "Developed a document anti-spoofing model and a training pipeline that incorporated human review of a dataset of over 300,000 images.",
      ],
    },
    {
      company: "Hanoi University of Science and Technology",
      title: "Teaching Assistant",
      dateRange: "Aug 2024 – Jan 2025",
      bullets: [
        {
          course: "Machine Learning",
          description: "Delivered classroom lectures and guided practical sessions on fundamental machine learning algorithms, model implementation, and evaluation.",
        },
        {
          course: "Introduction to Programming",
          description: "Guided students in programming fundamentals and algorithmic problem-solving, mentoring 40+ students per session through code review, debugging, and individualized feedback.",
        },
      ],
    },
  ],
  education: [
    {
      school: "Hanoi University of Science and Technology",
      degree: "B.S. in Data Science and Artificial Intelligence",
      dateRange: "Nov 2022 – Sep 2026",
      achievements: [
        "GPA: 3.49/4.00",
        "Selected coursework: Machine Learning, Deep Learning, Applied Statistics, Computer Vision, and Natural Language Processing (A in each).",
      ],
    },
  ],
  skills: [
    { label: "Programming", value: "Python, C++, Java" },
    { label: "Frameworks", value: "PyTorch, Hugging Face Transformers, Triton, vLLM" },
    { label: "Research", value: "LLM post-training, multi-GPU training, model evaluation" },
    { label: "English", value: "IELTS 7.0" },
  ],
};

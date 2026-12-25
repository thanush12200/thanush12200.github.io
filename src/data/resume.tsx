import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Thanush T",
  initials: "TT",
  url: "https://thanush.app",
  location: "Bengaluru, India",
  locationLink: "https://www.google.com/maps/place/bengaluru",
  description:
    "Implementation Engineer at Samanvay. I build software for people who do fieldwork, and the AI tooling around it.",
  summary:
    "I work at Samanvay on [Avni](https://avniproject.org), an open-source app that NGOs use to run health and education programmes in the field. Most of my time goes into setting Avni up for a programme: the forms, the JavaScript rules, and the PostgreSQL reports behind the dashboards. I also built the [physician review app for Tanuh's oral cancer screening](/#projects), which is live in production, and Avni's integration with ABDM, India's national health records network.\n\nThe other half of my work is [AI tooling for our own team](/#ai): a Claude Code toolkit that checks a configuration release before it ships, an eval runner, and tests for Avni AI's assistant. Outside work I finish small things, like a way to pay between two phones with no network.",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "TypeScript", icon: Typescript },
    { name: "Python", icon: Python },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Java", icon: Java },
    { name: "Docker", icon: Docker },
    { name: "React Native", icon: null },
    { name: "Spring Boot", icon: null },
    { name: "FastAPI", icon: null },
    { name: "LLM evals", icon: null },
    { name: "AI agents", icon: null },
    { name: "RAG", icon: null },
    { name: "Superset", icon: null },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "thanush.hpt@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/thanush12200",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/thanush-t-46a21825a/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:thanush.hpt@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Samanvay Foundation",
      href: "https://avniproject.org",
      location: "Bengaluru",
      title: "Implementation Engineer, Avni",
      logoUrl: "/avni.png",
      start: "Jun 2026",
      end: "Present",
      points: [
        "I set Avni up for NGO health and education programmes: their forms, the JavaScript rules that decide what a field worker is asked next, and the PostgreSQL reports in Metabase and Superset.",
        "Built the web app that physicians use to review oral cancer screenings for Tanuh. It is in production.",
        "Three rule changes broke a test organisation, so I wrote a gate that runs an organisation's rules with and without a change and blocks only what the change broke. It is part of a Claude Code toolkit the team runs before a configuration release.",
        "Built an eval runner that scores a model's answers and tool calls, and used it to compare five LLMs.",
        "Built Avni's ABDM integration through Eka Care, across the server, the admin web app and the Android app. It covers three milestones: finding or creating a patient's ABHA at registration (M1), sharing their visits with other facilities (M2), and asking other facilities for their records with the patient's consent (M3). It is in review as three pull requests.",
      ],
    },
    {
      company: "Samanvay Foundation",
      href: "https://avniproject.org",
      location: "Bengaluru",
      title: "Product Intern, Avni AI",
      logoUrl: "/avni.png",
      start: "Feb 2026",
      end: "May 2026",
      points: [
        "Worked on Avni AI's assistant, which runs on Dify.",
        "Read 22 real conversations to find where it failed. 7 of the 8 failures came down to missing rule code.",
        "Cut its prompts down and added to its knowledge base.",
        "Added new metrics and 100 offline example checks to the LLM-as-judge tests.",
      ],
    },
    {
      company: "Numa Soft Technologies",
      href: "https://www.numasoft.in",
      location: "Bengaluru",
      title: "R&D Intern",
      logoUrl: "/numasoft.png",
      start: "Jul 2025",
      end: "Aug 2025",
      points: [
        "Built Node.js REST APIs on MongoDB and designed the schemas behind them, with validation.",
      ],
    },
  ],
  education: [
    {
      school: "BNM Institute of Technology",
      href: "https://www.bnmit.org",
      degree: "B.E. Computer Science, CGPA 8.20",
      logoUrl: "/bnmit.png",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Evals Side by Side",
      href: "https://evals.thanush.app",
      dates: "Dec 2026",
      active: true,
      description:
        "Put the same questions to several language models and see which one does better. It checks text answers, tool calls and multi-step agent runs, shows how sure each score is, and says when a gap between two models could be luck.\n\nIt runs in your browser. You bring your own key for Anthropic, OpenAI, OpenRouter, Groq or Gemini, and the key stays in your tab. Scripted demo models let you try it without one.",
      technologies: ["TypeScript", "Next.js", "LLM evals", "Tool calling", "Playwright"],
      links: [
        {
          type: "Website",
          href: "https://evals.thanush.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/thanush12200/evals-side-by-side",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/evals.jpg",
      video: "",
    },
    {
      title: "Tanuh: Oral Cancer Screening",
      href: "https://samvit.tanuh.ai/ocs-guide",
      dates: "May 2026 - Present, at Samanvay",
      active: true,
      description:
        "Health workers screen patients for oral cancer in the Avni mobile app, and a physician reviews each screening on the web. I built that review app in React and TypeScript, and it is live in production.\n\nIt loads patients with one paged fetch cached in IndexedDB, on paged encounter APIs I added to Avni's Spring Boot server. I also built the referral slip PDF, the Superset dashboard for the screening and referral funnel, and a check that stops a release when the live configuration no longer matches the app.",
      technologies: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Superset"],
      links: [
        {
          type: "User guide",
          href: "https://samvit.tanuh.ai/ocs-guide",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/tanuh-guide.png",
      video: "",
    },
    {
      title: "Air Pay: Payments With No Network",
      href: "",
      dates: "Dec 2026, hackathon",
      active: true,
      description:
        "Small payments between two ordinary Android phones with no network and no NFC. The shop shows a QR code, the payer scans it and shows one back, and the shop's phone checks the payment offline and speaks the result in Kannada.\n\nThe payment settles on a ledger when either phone is next online, and a double spend is caught at that point. The phone and the server run the same TypeScript payment code. It is a prototype that uses test money.",
      technologies: ["TypeScript", "Android", "QR", "Digital signatures"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "MindGuard",
      href: "https://github.com/thanush12200/mindguard",
      dates: "2026",
      active: true,
      description:
        "Emotional wellness check-ins for students and young professionals. You write a short check-in. It estimates the emotion, keeps a mood history and suggests one small action. It is for support, not diagnosis.\n\nA crisis detector runs first, and if it fires the coaching stops and helplines are shown. Both models run on the CPU with ONNX. The emotion model scores macro-F1 0.934 on 180 held-out check-ins.",
      technologies: ["React", "FastAPI", "ONNX", "DistilRoBERTa"],
      links: [
        {
          type: "Source",
          href: "https://github.com/thanush12200/mindguard",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "FAA: Grocery Delivery",
      href: "https://github.com/thanush12200/Hospet_delivery_app",
      dates: "Sep 2026",
      active: true,
      description:
        "Grocery delivery for a store in Hospet: a customer app, a rider app and an admin console on one Postgres database. Orders and stock change together inside PL/pgSQL functions, behind row-level security. The customer app installs as a PWA and keeps its catalogue offline.",
      technologies: ["React", "TypeScript", "Supabase", "PostgreSQL", "PWA"],
      links: [
        {
          type: "Source",
          href: "https://github.com/thanush12200/Hospet_delivery_app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/faa.jpg",
      video: "",
    },
    {
      title: "Smart Agri Hub",
      href: "https://github.com/thanush12200/smart-AgriHub",
      dates: "Feb 2026 - Apr 2026, final-year project",
      active: true,
      description:
        "Crop and fertilizer prediction for farmers, with live weather alerts. A FastAPI and scikit-learn service makes the predictions behind a Node.js API. Farmers and admins log in with separate roles, and alerts arrive over Socket.IO.",
      technologies: ["React", "Node.js", "MongoDB", "FastAPI", "scikit-learn"],
      links: [
        {
          type: "Source",
          href: "https://github.com/thanush12200/smart-AgriHub",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  aiWork: [
    {
      title: "Agent toolkit",
      dates: "Claude Code",
      description:
        "Skills and Python tools that check an Avni configuration release before it ships. Hooks block force pushes, unapproved Jira posts and browser actions on live servers.",
    },
    {
      title: "Rule gate",
      dates: "Python",
      description:
        "Runs an organisation's rules with and without a change, and blocks only the failures the change introduced. I added it after three rule regressions reached a test organisation.",
    },
    {
      title: "Eval runner",
      dates: "LLM evals",
      description:
        "Scores a model's answers and tool calls on a fixed set of cases. I used it to compare five models.",
    },
    {
      title: "Assistant tests",
      dates: "Dify, LLM-as-judge",
      description:
        "For Avni AI's assistant: trimmed prompts, a larger knowledge base, and new metrics and offline checks in the judge tests.",
    },
    {
      title: "Text clean-up CLI",
      dates: "Anthropic API",
      description:
        "Rewrites outgoing text. It masks phone numbers and IDs before the call, and fails if any number, ID or date comes back changed.",
    },
  ],
} as const;

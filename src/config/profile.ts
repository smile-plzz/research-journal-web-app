export interface TimelineEntry {
  when: string;
  title: string;
  organization: string;
  kind: "Education" | "Work" | "Venture";
  summary: string;
  link?: { label: string; href: string };
  provenance: "owner-cv";
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
  provenance: "owner-cv";
}

export interface ResearchCredit {
  workTitle: string;
  workSlug: string;
  workKind: "work" | "project";
  supervisor: string;
  department: string;
  institution: string;
  provenance: "owner-cv";
}

export const researchStatement = {
  lead: "Across software, public health, and culture, my work circles three questions:",
  questions: [
    "Where does human judgment end and AI automation take over?",
    "How do physical and digital spaces shape who gets care, voice, or reach?",
    "What happens when local tools stay fast, offline, and under your own control?",
  ],
  musicThread:
    "Before studying the Bangladeshi music ecosystem computationally, I co-ran NO MORE FREE MUSIC and filmed music videos for local bands.",
};

export const journeyTimeline: TimelineEntry[] = [
  {
    when: "2026",
    title: "Master's in Information Technology",
    organization: "Jahangirnagar University (IIT)",
    kind: "Education",
    summary:
      "Completed with a CGPA of 3.58/4.00. Graduate research on the TCRA framework (Transparency, Controllability, Reliability, Auditability) for AI-assisted software systems.",
    link: {
      label: "Read TCRA thesis",
      href: "/works/tcra-intelligence-automation-boundary",
    },
    provenance: "owner-cv",
  },
  {
    when: "Apr 2025 to Oct 2026",
    title: "Executive, CRM",
    organization: "Devsnest LLC",
    kind: "Work",
    summary:
      "Shopify SaaS onboarding, feature QA, and author of the Dynamatic help documentation (help.dynamaticapp.com).",
    provenance: "owner-cv",
  },
  {
    when: "Mar 2023 to Dec 2025",
    title: "IT Trainer and Consultant",
    organization: "Dhaka Technical Teachers Training Institute (DTTTI)",
    kind: "Work",
    summary:
      "Delivered NSDA Level 3 programs and led campus network and server rollout.",
    provenance: "owner-cv",
  },
  {
    when: "2023",
    title: "BSc in Computer Science and Engineering",
    organization: "North South University",
    kind: "Education",
    summary:
      "Undergraduate studies in algorithms, software systems, biomedical imaging, and the Med-Tech senior design project.",
    link: {
      label: "View Med-Tech project",
      href: "/projects/med-tech",
    },
    provenance: "owner-cv",
  },
  {
    when: "2021 to 2023",
    title: "Founder",
    organization: "15-Miles",
    kind: "Venture",
    summary:
      "Produced documentaries, music videos, and six drone cinematography and survey projects.",
    provenance: "owner-cv",
  },
  {
    when: "2021 to 2022",
    title: "Co-founder",
    organization: "NO MORE FREE MUSIC",
    kind: "Venture",
    summary:
      "Built a paid pre-release model focused on fair compensation for local artists.",
    link: {
      label: "Bangladesh Music Evolution study",
      href: "/works/bangladesh-music-evolution",
    },
    provenance: "owner-cv",
  },
];

export const certifications: CertificationEntry[] = [
  {
    title: "Atlassian Certifications",
    issuer: "Atlassian",
    date: "Jul 2026",
    provenance: "owner-cv",
  },
  {
    title: "AI and Claude Courses",
    issuer: "Anthropic",
    date: "May to Jun 2026",
    provenance: "owner-cv",
  },
  {
    title: "Computer Operation Level 3",
    issuer: "NSDA",
    date: "Feb 2025",
    provenance: "owner-cv",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "Dec 2024",
    provenance: "owner-cv",
  },
];

export const researchCredits: ResearchCredit[] = [
  {
    workTitle: "Brain Tumor Classification using EfficientNet and Grad-CAM",
    workSlug: "brain-tumor-classification-efficientnet-gradcam",
    workKind: "work",
    supervisor: "Dr. Mohammad Monirujjaman Khan",
    department: "Department of Electrical and Computer Engineering",
    institution: "North South University",
    provenance: "owner-cv",
  },
  {
    workTitle: "Med-Tech: Online doctor consultation with OCR",
    workSlug: "med-tech",
    workKind: "project",
    supervisor: "Dr. Shohana Rahman Deeba",
    department: "Department of Electrical and Computer Engineering",
    institution: "North South University",
    provenance: "owner-cv",
  },
];

export function getSupervisorForWork(slug: string): ResearchCredit | undefined {
  return researchCredits.find(
    (c) => c.workKind === "work" && c.workSlug === slug
  );
}

export function getSupervisorForProject(slug: string): ResearchCredit | undefined {
  return researchCredits.find(
    (c) => c.workKind === "project" && c.workSlug === slug
  );
}

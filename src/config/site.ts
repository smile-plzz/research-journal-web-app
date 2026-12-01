const DEFAULT_SITE_URL = "https://research-journal-kappa.vercel.app";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export const FRAME_ANCESTOR_ALLOWLIST = [
  "'self'",
  "https://smile-plzz.github.io",
] as const;

export const siteConfig = {
  name: "Research and Projects",
  subtitle: "Md. Ismail Hossain",
  shortName: "Research and Projects",
  title: "Research and Projects | Md. Ismail Hossain",
  description:
    "Academic research archive and software project showcase by Md. Ismail Hossain: scholarly monographs, empirical data science studies, web apps, and desktop tools.",
  url: resolveSiteUrl(),
  author: {
    name: "Md. Ismail Hossain",
    banglaName: "মোঃ ইসমাইল হোসেন",
    githubUsername: "smile-plzz",
    githubUrl: "https://github.com/smile-plzz",
    portfolioUrl: "https://smile-plzz.github.io/Ismail_Hossain/",
    linkedinUrl: "https://www.linkedin.com/in/md-ismail-hossain-2938541b1/",
    role: "Researcher and builder · North South University and Jahangirnagar University",
    expandedRole: "BSc CSE, North South University · Master's in IT, Jahangirnagar University",
    institution: "Jahangirnagar University",
    department: "Institute of Information Technology (IIT)",
    location: "Dhaka, Bangladesh",
    email: "ismailhossain013@gmail.com",
  },
  nav: [
    { label: "Research", href: "/research" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
  links: {
    github: "https://github.com/smile-plzz",
    portfolio: "https://smile-plzz.github.io/Ismail_Hossain/",
    linkedin: "https://www.linkedin.com/in/md-ismail-hossain-2938541b1/",
    email: "mailto:ismailhossain013@gmail.com",
  },
};

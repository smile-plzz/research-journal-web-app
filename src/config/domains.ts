export interface DomainDefinition {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  color: {
    bg: string;
    text: string;
    border: string;
    accent: string;
  };
  keywords: string[];
}

const NEUTRAL_DOMAIN_TOKEN = {
  bg: "bg-surface-muted",
  text: "text-ink-secondary",
  border: "border-hairline",
  accent: "#9A3F2E",
};

export const researchDomains: DomainDefinition[] = [
  {
    id: "ai-hci-tcra",
    slug: "ai-hci-tcra",
    name: "AI, Human-Computer Interaction & Software Engineering",
    shortName: "AI & HCI",
    description:
      "Locating the intelligence-automation boundary, evaluating vibe-coded LLM systems, code auditor frameworks, and empirical evaluation of AI software trust.",
    longDescription:
      "Investigates the boundary between human intent and automated code generation. Central to this domain is the TCRA Framework (Transparency, Controllability, Reliability, Auditability) formulated at Jahangirnagar University PMIT, alongside empirical benchmarking of developer agency, reliability boundaries, and model hallucinations in software development.",
    color: NEUTRAL_DOMAIN_TOKEN,
    keywords: [
      "TCRA Framework",
      "Vibecoding",
      "AI Code Generation",
      "LLM Reliability",
      "Transparency",
      "Controllability",
      "Auditability",
      "Software Engineering",
    ],
  },
  {
    id: "ludology-game-studies",
    slug: "ludology-game-studies",
    name: "Game Studies & Critical Ludology",
    shortName: "Game Studies",
    description:
      "Interdisciplinary scholarly monographs deconstructing narrative deception, moral complicity, military satire, and procedural trauma in interactive media.",
    longDescription:
      "Employs critical humanities, procedural rhetoric, narrative theory, and post-Cold War political analysis to examine major contemporary video game texts. Conducted through the structured 15+ stage monograph pipeline covering exhaustive scene-matrices, ludonarrative dissonance, and moral agency.",
    color: NEUTRAL_DOMAIN_TOKEN,
    keywords: [
      "Ludology",
      "Critical Game Studies",
      "Narrative Analysis",
      "Military Satire",
      "Moral Agency",
      "Procedural Rhetoric",
      "Trauma Theory",
      "Interactive Storytelling",
    ],
  },
  {
    id: "health-gis-biomedical",
    slug: "health-gis-biomedical",
    name: "Public Health, GIS & Biomedical Engineering",
    shortName: "Public Health & GIS",
    description:
      "Spatial disparities in healthcare accessibility, OSM routing network analysis, socioeconomic inequality modeling, and deep learning MRI classification.",
    longDescription:
      "Combines geospatial data science (OSM road networks, catchment modeling, Lorenz inequality indices) with deep learning architectures (EfficientNet with Grad-CAM visual interpretability) to tackle healthcare delivery inequities and clinical diagnostics in developing nations.",
    color: NEUTRAL_DOMAIN_TOKEN,
    keywords: [
      "Healthcare Accessibility",
      "GIS",
      "Spatial Disparities",
      "OSM Routing",
      "EfficientNet",
      "Grad-CAM",
      "Medical Imaging",
      "Brain Tumor MRI",
    ],
  },
  {
    id: "political-social-forensics",
    slug: "political-social-forensics",
    name: "Politics, History & Digital Forensics",
    shortName: "Politics & History",
    description:
      "Investigations of political communication, conflict and national memory in Bangladesh: disinformation and mobilization in 2024, the Chittagong Hill Tracts after the 1997 Accord, and how the 1971 war is remembered.",
    longDescription:
      "Evidence-led studies of Bangladeshi politics. Work here covers the information ecosystem around the July 2024 transition (interrupted time series, claims ledgers, fact-checking corpora), a source-graded baseline of conflict in the Chittagong Hill Tracts and on the Myanmar border, and a longitudinal design for how successive governments have represented the 1971 Liberation War. Every claim is traced to a source record.",
    color: NEUTRAL_DOMAIN_TOKEN,
    keywords: [
      "Digital Forensics",
      "Disinformation",
      "Interrupted Time Series",
      "Social Media Mobilization",
      "Political Cancellation",
      "Fact-Checking Corpus",
      "Claims Ledger",
      "Collective Memory",
      "1971 Liberation War",
      "Chittagong Hill Tracts",
    ],
  },
  {
    id: "computational-musicology",
    slug: "computational-musicology",
    name: "Computational Musicology & Cultural Studies",
    shortName: "Computational Musicology",
    description:
      "Network analysis of genre development, longitudinal listener taste evolution, artist influence graphs, and musical subculture dynamics in Bangladesh.",
    longDescription:
      "Bridges ethnomusicology, sociological preference curves, and graph theory. Analyzes the fifty-year evolution of contemporary Bangladeshi music through artist influence networks, concert ecosystem taxonomies, and demographic openness aging models.",
    color: NEUTRAL_DOMAIN_TOKEN,
    keywords: [
      "Computational Musicology",
      "Network Analysis",
      "Genre Evolution",
      "Listener Taste Lifecycles",
      "Bangladeshi Rock Lineage",
      "Cultural Informatics",
    ],
  },
];

export function getDomainById(id: string): DomainDefinition | undefined {
  return researchDomains.find((d) => d.id === id || d.slug === id);
}

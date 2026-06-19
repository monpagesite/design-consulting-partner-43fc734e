export interface Project {
  id: number;
  client: string;
  title: string;
  challenge: string;
  discipline: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  offerings: string[];
}

export interface ContactMethod {
  id: number;
  method: string;
  value: string;
  href: string;
  description: string;
}

export const siteContent = {
  meta: {
    title: "Design Consulting Partner — Strategic design expertise for established companies",
    description: "I help mid-to-senior leaders at established companies solve complex design challenges — from brand architecture and product vision to hands-on team collaboration.",
  },
  
  header: {
    wordmark: "Design Partner",
    nav: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Approach", href: "#approach" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Let's talk",
  },

  hero: {
    overline: "DESIGN CONSULTING PARTNER",
    headline: "Strategic design expertise that bridges vision and execution.",
    subtext: "I help mid-to-senior leaders at established companies solve complex design challenges — from brand architecture and product vision to hands-on team collaboration. The partner who sees what you're building toward and knows how to get there.",
    credibility: "15+ years · Trusted by Series A–C startups and Fortune 500 teams",
    primaryCta: "View selected work",
    secondaryCta: "Let's talk about your project",
  },

  work: {
    overline: "SELECTED PROJECTS",
    heading: "Work that moves organizations forward.",
  },

  services: {
    overline: "WHAT I DO",
    heading: "From strategy to execution, scaled to what you need.",
    intro: "Whether you need a strategic thought partner, hands-on design execution, or the discipline to bridge both — I work with you where the gaps are.",
  },

  approach: {
    overline: "HOW I WORK",
    heading: "Partnership built on clarity, not PowerPoint theater.",
    philosophy: [
      {
        id: 1,
        principle: "I ask the uncomfortable questions early.",
        description: "Most design problems are actually strategy or organizational problems wearing a visual disguise. I uncover what you're really solving for — and whether design is the right tool — before we commit to a path.",
      },
      {
        id: 2,
        principle: "I adapt to your velocity and structure.",
        description: "No rigid process. Some clients need weekly embedded partnership; others need monthly check-ins and strategic artifacts. I meet you where you are, from scrappy startups to matrixed enterprises.",
      },
      {
        id: 3,
        principle: "I leave behind systems, not just files.",
        description: "When the engagement ends, you should have more than polished deliverables — you should have principles, templates, and a repeatable approach your team can own and evolve.",
      },
    ],
  },

  contact: {
    overline: "LET'S WORK TOGETHER",
    heading: "Start with a conversation, not a contract.",
    intro: "Most engagements begin with a 30-minute call to map the challenge, clarify scope, and determine if there's a fit. No pitch deck, no obligation — just an honest conversation about whether I can help.",
    placeholder: {
      email: "hello@designpartner.com",
      calendly: "Schedule an intro call",
      linkedin: "Connect on LinkedIn",
    },
  },

  footer: {
    wordmark: "Design Partner",
    tagline: "Strategic design consulting for established companies.",
    copyright: "© 2024 Design Partner. All rights reserved.",
  },
};

export const projects: Project[] = [
  {
    id: 1,
    client: "Series B Fintech",
    title: "Product vision & design system foundation",
    challenge: "Unified fragmented product experiences across 4 platforms into a coherent design language that could scale with the team.",
    discipline: "Design Systems · Product Strategy",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    client: "Global CPG Brand",
    title: "Brand architecture redesign",
    challenge: "Clarified positioning for 12 sub-brands under new parent identity during acquisition, maintaining equity while creating coherence.",
    discipline: "Brand Strategy · Visual Identity",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    client: "Healthcare SaaS",
    title: "Embedded product design partnership",
    challenge: "Led design for 0→1 patient portal, from concept through beta launch in 6 months, working directly with engineering and clinical teams.",
    discipline: "Product Design · User Research",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    client: "Enterprise HR Platform",
    title: "Design sprint facilitation & roadmap",
    challenge: "Aligned cross-functional stakeholders on 18-month product vision, then designed the first two quarters of features to prove the direction.",
    discipline: "Facilitation · Product Strategy",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 5,
    client: "D2C Fashion Startup",
    title: "End-to-end brand & digital experience",
    challenge: "Built the brand from scratch — naming, identity, voice, e-commerce design — launching in 4 months to meet funding milestone.",
    discipline: "Brand Design · E-commerce",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea8f6e95?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 6,
    client: "B2B SaaS Platform",
    title: "Navigation & IA restructure",
    challenge: "Redesigned information architecture for platform that had grown from 15 to 200+ features, reducing support tickets by 35%.",
    discipline: "Information Architecture · UX Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  },
];

export const services: Service[] = [
  {
    id: 1,
    title: "Strategic design leadership",
    description: "When you need a design voice in the room where strategy happens.",
    offerings: [
      "Product & brand vision development",
      "Design audits and opportunity assessments",
      "Executive design workshops and alignment",
      "Design org structure and hiring roadmaps",
      "Cross-functional team facilitation",
    ],
  },
  {
    id: 2,
    title: "Hands-on execution",
    description: "When you need someone to actually make the work, not just advise on it.",
    offerings: [
      "Brand identity and design systems",
      "Product design (web, mobile, SaaS)",
      "Design sprint facilitation and rapid prototyping",
      "Marketing and campaign creative",
      "Pitch decks and board presentation design",
    ],
  },
  {
    id: 3,
    title: "Embedded partnership",
    description: "When you need ongoing design capacity without hiring full-time.",
    offerings: [
      "Fractional design director / head of design",
      "Weekly or bi-weekly retainer arrangements",
      "Integrated with your internal teams and tools",
      "Mentorship for junior designers and PMs",
      "Design QA and stakeholder review",
    ],
  },
];

export const contactMethods: ContactMethod[] = [
  {
    id: 1,
    method: "Email",
    value: "hello@designpartner.com",
    href: "mailto:hello@designpartner.com",
    description: "For project inquiries and detailed briefs",
  },
  {
    id: 2,
    method: "Schedule a call",
    value: "30-minute intro call",
    href: "#contact",
    description: "Most engagements start here",
  },
  {
    id: 3,
    method: "LinkedIn",
    value: "Connect professionally",
    href: "#contact",
    description: "See recommendations and past work",
  },
];

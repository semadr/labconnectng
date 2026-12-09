/**
 * LabConnect NG — all page copy as data.
 * Each block matches one section widget's controls, so the same structure
 * can be used as Elementor widget defaults (repeaters = arrays).
 */
import type { ButtonProps } from "./atoms";
import type { CampaignCardProps, NavLink, PricingCardProps, StatItem, StepItem, TestimonialCardProps, TrustItem, WorkCardProps } from "./molecules";
import type { ServiceCardProps } from "./molecules/ServiceCard";
import type { MetricItem } from "./molecules/Stats";

export const site = {
  brand: "LabConnect NG",
  /** Business WhatsApp number in international format, digits only (e.g. 2348012345678). Empty = WhatsApp lets the visitor pick a chat. */
  whatsappNumber: "2349025997196",
  copyright: "© 2026 LabConnect NG. All rights reserved.",
  footerTagline: "Research deserves to be seen.",
};

export function whatsappLink(message: string) {
  const base = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const nav: { links: NavLink[]; cta: ButtonProps } = {
  links: [
    { label: "Services", href: "#services" },
    { label: "How R-VaaS Works", href: "#rvaas" },
    { label: "Packages", href: "#packages" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Start Your Project", href: "/new-order", icon: "arrow-right", size: "sm" },
};

export const hero = {
  badges: [
    { label: "Research Visibility as a Service", variant: "outline" as const },
    { label: "For academic researchers", variant: "mint-soft" as const, icon: "sparkles" as const, dot: "live" as const },
  ],
  title: "Your Research Deserves To Be Seen, Not Just Published.",
  highlight: ["Seen, Not Just Published."],
  description:
    "R-VaaS turns your papers into graphical abstracts, carousels, social cards and posters that peers, funders and the public actually read, share and cite.",
  buttons: [
    { label: "Choose a package", href: "#packages", variant: "primary", size: "lg" },
    { label: "See how it works", href: "#rvaas", variant: "outline", size: "lg" },
  ] satisfies ButtonProps[],
  stats: [
    { value: "100+", label: "Papers visualized" },
    { value: "4", label: "Formats per paper" },
    { value: "48 hrs", label: "Fast first delivery" },
  ] satisfies StatItem[],
  campaign: {
    tag: "Graphical abstract",
    eyebrow: "From manuscript to momentum",
    eyebrowIcon: "flask",
    title: "One paper. One story. Designed to be shared.",
    body: "1 core message · 3 key findings · 1 visual hook people remember.",
    ctaLabel: "Start with your paper",
    ctaSub: "No design work needed from you.",
    href: "#packages",
  } satisfies CampaignCardProps,
  note: { icon: "file" as const, title: "R-VaaS · Research Visibility", subtitle: "Seen, shared and cited — not shelved." },
};

export const marquee = ["Graphical abstracts", "Research carousels", "Social cards", "Conference posters", "LinkedIn", "X / Twitter", "Citations"];

export const researchServices = {
  badge: "What we make",
  title: "Visuals that carry your research further",
  highlight: "further",
  description: "Every paper becomes one coherent visual system — built for journals, conferences and social feeds.",
  items: [
    { icon: "file", title: "Graphical Abstracts", description: "Your whole paper understood at a glance — ready for journals and conference slides." },
    { icon: "share", title: "Research Carousels", description: "Swipeable slides that walk readers through the problem, method and result." },
    { icon: "megaphone", title: "Social Cards", description: "Share-ready cards for LinkedIn and X that start real conversations about your work." },
    { icon: "pen", title: "Conference Posters", description: "Bold hierarchy and one visual hook — readable from two metres away." },
  ] satisfies ServiceCardProps[],
};

export const rvaas = {
  badge: "How it works",
  subBadge: "A repeatable process",
  title: "R-VaaS — Research Visibility as a Service",
  highlight: "R-VaaS",
  quote: "“Your Research Deserves To Be Seen, Not Just Published.”",
  description:
    "We transform research works into stunning, shareable designs through a repeatable process. For researchers ready to get their visibility started — we turn complex papers into visuals people actually understand, share and cite.",
  chips: ["Graphical abstracts", "Carousels", "Social cards", "Posters"],
  panel: {
    eyebrow: "From manuscript to momentum",
    title: "Your findings are too important to stay inside a PDF.",
    body: "R-VaaS gives every paper a visual system — so a busy reader can grasp it in seconds and remember it long after.",
    metrics: [
      { value: "1", label: "Core message" },
      { value: "3", label: "Key findings" },
      { value: "1", label: "Visual hook", highlight: true },
    ] satisfies MetricItem[],
  },
  process: {
    title: "How R-VaaS Works",
    eyebrow: "Repeatable process",
    steps: [
      { number: "01", title: "Submit Your Paper", description: "Share your manuscript, key findings and figures. No design work needed from you." },
      { number: "02", title: "We Extract The Story", description: "We distill 1 core message, 3 key findings and 1 visual hook people will remember." },
      { number: "03", title: "We Design The System", description: "Graphical abstract, carousel, social cards and poster — one coherent visual system." },
      { number: "04", title: "We Post & Amplify", description: "Scheduled posting for a month. Your work gets seen, shared and cited — not shelved." },
    ] satisfies StepItem[],
  },
};

export const rvaasPackages = {
  title: "R-VaaS packages",
  highlight: "R-VaaS",
  note: "1 paper, 2 papers and more — we scale with your output.",
  items: [
    {
      id: "one-paper",
      badge: "R-VaaS 01",
      name: "1 Paper / Month",
      amount: "₦35,000",
      period: "/ month",
      description: "Start your visibility with one paper, beautifully translated for the world.",
      features: ["1 paper transformed", "1 graphical abstract", "5 carousel slides", "4 social cards", "1-month posting plan"],
    },
    {
      id: "two-papers",
      badge: "Most popular for researchers",
      name: "2 Papers / Month",
      amount: "₦60,000",
      period: "/ month",
      description: "Keep momentum. Publish, visualise, post — then do it again.",
      features: ["2 papers transformed", "2 graphical abstracts", "10 carousel slides", "8 social cards", "2-month posting plan"],
      featured: true,
    },
    {
      id: "growth",
      badge: "R-VaaS 03",
      name: "Researcher Growth",
      amount: "₦100,000",
      period: "/ 3 months",
      description: "A longer runway for a researcher building a recognisable public profile.",
      features: ["3+ papers transformed", "Personal brand kit", "LinkedIn + X strategy", "Conference poster"],
    },
  ] satisfies PricingCardProps[],
};

export const portfolio = {
  badge: "Selected work",
  title: "Research made unforgettable.",
  description: "Abstracts, carousels and posters that turn complex findings into ideas people remember.",
  items: [
    {
      kind: "abstract",
      theme: "mint",
      tag: "Graphical abstract",
      tagVariant: "dark",
      title: "What changed after the intervention?",
      metrics: [
        { value: "1", label: "Core question" },
        { value: "3", label: "Key findings" },
        { value: "→", label: "Clear takeaway", highlight: true },
      ],
      body: "Designed for quick reading, conference sharing and social posting.",
    },
    { kind: "carousel", theme: "purple", tag: "Research carousel", title: "Slide 1: The problem everyone missed.", body: "Swipe through the evidence, method and result — one idea per slide." },
    { kind: "poster", theme: "white", tag: "Conference poster", tagVariant: "mint-soft", title: "A poster people actually stop to read.", body: "Bold hierarchy, one visual hook and findings that can be understood from two metres away.", footerLabel: "Ready for print + LinkedIn" },
  ] satisfies WorkCardProps[],
};

export const howItWorks = {
  badge: "Simple by design",
  title: "How it works",
  description: "Send your paper. We design it. You share it with confidence.",
  steps: [
    { number: "01", title: "Share your brief", description: "Send your paper, key findings and figures — plus where you want it seen." },
    { number: "02", title: "We design it", description: "We craft a clean, on-brand visual system that is easy to understand and ready to share." },
    { number: "03", title: "You get seen", description: "Post it, print it, or let us schedule it. Your work reaches the people who need it." },
  ] satisfies StepItem[],
};

export const testimonials: TestimonialCardProps[] = [
  {
    quote: "R-VaaS turned a dense paper into a graphical abstract my network actually understood. The conversation started before the journal link did.",
    name: "PhD Candidate & Researcher",
    role: "Research Visibility as a Service",
    initials: "PhD",
    tone: "dark",
    badge: "R-VaaS client",
  },
  {
    quote: "My conference poster finally drew a crowd. Colleagues asked for the carousel version to share with their teams.",
    name: "Senior Lecturer",
    role: "Researcher Growth plan",
    initials: "SL",
  },
];

export const finalCta = {
  title: "Ready to be seen — for the right reasons?",
  highlight: "for the right reasons?",
  description: "Pick your plan and start your project. You will know exactly what you are getting, when it arrives, and how it helps you grow.",
  buttonLabel: "Start R-VaaS on WhatsApp",
  trust: [
    { icon: "badge-check", label: "Clear packages" },
    { icon: "calendar", label: "Fast turnaround" },
    { icon: "zap", label: "Designed to be shared" },
  ] satisfies TrustItem[],
};

export const footer = {
  tagline: "Research Visibility as a Service — giving academic work the visibility it deserves.",
  columns: [
    {
      title: "What we make",
      links: researchServices.items.map((s) => ({ label: s.title, href: "#services" })),
    },
    {
      title: "R-VaaS",
      links: [
        { label: "How it works", href: "#rvaas" },
        { label: "Packages", href: "#packages" },
        { label: "Selected work", href: "#work" },
      ],
    },
  ],
  cta: {
    title: "Start a project",
    body: "Choose a package and tell us what you want the world to see.",
    button: { label: "Start Your Project", href: "#contact", size: "sm" } satisfies ButtonProps,
  },
};

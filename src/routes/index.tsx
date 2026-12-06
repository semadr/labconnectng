import { createFileRoute } from "@tanstack/react-router";
import { SelectionProvider } from "@/components/lc/selection";
import {
  FinalCta,
  Hero,
  HowItWorksSection,
  Portfolio,
  ResearchServices,
  RvaasSection,
  SiteFooter,
  SiteHeader,
  TrustMarquee,
} from "@/components/lc/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LabConnect R-VaaS — Research Visibility for Academic Researchers" },
      {
        name: "description",
        content:
          "R-VaaS turns academic papers into graphical abstracts, carousels, social cards and posters that people read, share and cite.",
      },
      { property: "og:title", content: "LabConnect R-VaaS — Your research deserves to be seen" },
      {
        property: "og:description",
        content: "Research Visibility as a Service for academic researchers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SelectionProvider>
      <div className="lc-root">
        <SiteHeader />
        <main>
          <Hero />
          <TrustMarquee />
          <ResearchServices />
          <RvaasSection />
          <Portfolio />
          <HowItWorksSection />
          <FinalCta />
        </main>
        <SiteFooter />
      </div>
    </SelectionProvider>
  );
}

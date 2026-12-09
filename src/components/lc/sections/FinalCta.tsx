import { DotGrid, Heading, LogoMark, Text } from "../atoms";
import { finalCta as defaults, rvaasPackages, whatsappLink } from "../content";
import { ButtonGroup, TrustRow } from "../molecules";
import { useSelection } from "../selection";

/** Section widget: "LC Final CTA" — WhatsApp button that carry the chosen package. */
export function FinalCta({ data = defaults }: { data?: typeof defaults | undefined }) {
  const { rvaasPackage } = useSelection();
  const research = rvaasPackages.items.find((p) => p.id === rvaasPackage);
  const researchMsg = `Hello LabConnect, I am a researcher and I'd like to start R-VaaS with the ${research?.name} plan (${research?.amount} ${research?.period}).`;
  return (
    <section id="contact" className="lc-section">
      <div className="lc-container">
        <div className="lc-final-cta">
          <DotGrid className="lc-dots--a" />
          <DotGrid className="lc-dots--b" />
          <span className="lc-final-cta__mark">
            <LogoMark />
          </span>
          <Heading text={data.title} highlight={data.highlight} level="h2" tone="on-dark" />
          <Text size="lead" onDark>
            {data.description}
          </Text>
          <ButtonGroup
            align="center"
            buttons={[
              { label: "Start online — upload your paper", href: `/new-order?pkg=${rvaasPackage}`, variant: "accent", size: "lg", icon: "arrow-right" },
              { label: data.buttonLabel, href: whatsappLink(researchMsg), external: true, variant: "light", size: "lg" },
            ]}
          />
          <p className="lc-final-cta__summary" aria-live="polite">
            Selected plan: <strong>{research?.name}</strong> · {research?.amount} {research?.period}
          </p>
          <TrustRow items={data.trust} align="center" onDark />
        </div>
      </div>
    </section>
  );
}

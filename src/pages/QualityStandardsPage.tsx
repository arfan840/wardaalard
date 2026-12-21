import {
  Check,
  ClipboardCheck,
  FileSpreadsheet,
  Info,
  LayoutGrid,
  PackageCheck,
  Sparkles,
  Warehouse,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { qualityPillars } from '../data/content';

const iconMap = {
  sparkles: Sparkles,
  warehouse: Warehouse,
  packageCheck: PackageCheck,
  layoutGrid: LayoutGrid,
  clipboardCheck: clipboardCheckIcon,
  fileSpreadsheet: FileSpreadsheet,
};

function clipboardCheckIcon(props: { className?: string; strokeWidth?: number }) {
  return <ClipboardCheck {...props} />;
}

export function QualityStandardsPage() {
  return (
    <>
      <SeoHead
        title="Quality & Standards | Wholesale Foodstuff Distribution UAE"
        description="How Warda Al Ard Trading LLC prioritizes batch shelf-life visibility, clean handling, packaging integrity, dry vs. chilled separation, and transparent sourcing."
        path="/quality-standards"
      />

      <PageHero
        eyebrow="Quality & Standards"
        title="Careful Handling From Supplier Carton to Buyer Delivery"
        description="Consistent shelf-life checks, clean packaging, honest specifications, and responsible stock rotation underpin every wholesale consignment we coordinate."
        image="/images/quality-inspection.jpg"
        imageAlt="Quality coordinator reviewing clipboard in an organized warehouse aisle (illustrative image)"
        imageCaption="Illustrative photography. No external certifications are displayed without verified documentation."
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Quality-Conscious Distribution
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Practical Checks Over Unverified Claims
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#525B58]">
                Commercial food buyers depend on predictable quality: intact cartons,
                readable production and expiry dates, clean food-grade liners, and proper
                separation between ambient dry staples and temperature-sensitive goods.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                We do not display invented compliance badges or unverified certification
                seals. Any producer certificates, origin papers, or Halal documentation
                required for an order are confirmed directly prior to shipment.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE] p-3">
                <img
                  src="/images/prod-pasta-penne.jpg"
                  alt="Close-up of Arbella Penne Rigate 500 g pack showing clear production and best-before dates"
                  className="aspect-[16/10] w-full rounded-sm object-cover"
                  loading="lazy"
                />
                <p className="mt-3 px-2 text-xs italic text-[#525B58]">
                  Actual product label showing clear batch, production &amp; best-before date markings.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative bg-[#F7F5EE] py-20 lg:py-28">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              Core Standards
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              Six Pillars of Responsible Distribution
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {qualityPillars.map((pillar, idx) => {
              const Icon = iconMap[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={idx * 65}>
                  <article className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 shadow-[0_8px_24px_rgba(23,63,50,0.04)] transition-all duration-300 hover:border-[#C5A56A]/65">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#173F32] text-[#DFC99A]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#173F32]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525B58]">
                      {pillar.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#173F32]/8 pt-5 text-sm text-[#252B29]">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#61966A]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex items-start gap-3 rounded-sm border border-[#C5A56A]/40 bg-white p-5 text-xs leading-relaxed text-[#525B58]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7F47]" />
            <p>
              <strong>Documentation Statement:</strong> Specific compliance records, product
              origin certificates, and manufacturer specifications are provided directly upon
              verified trade enquiry rather than represented via generic website badges.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

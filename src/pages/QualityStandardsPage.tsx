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
  clipboardCheck: ClipboardCheck,
  fileSpreadsheet: FileSpreadsheet,
};

export function QualityStandardsPage() {
  return (
    <>
      <SeoHead
        title="Quality & Storage Standards | Food Warehousing UAE"
        description="Discover Warda Al Ard Trading LLC's focus on food hygiene, proper storage practices, product handling, warehouse organization, and responsible inventory management."
        path="/quality-standards"
      />

      <PageHero
        eyebrow="Quality & Storage Standards"
        title="Careful Practices That Protect Food Integrity"
        description="Maintaining cleanliness, order, and responsible handling is central to how Warda Al Ard Trading LLC approaches commercial food storage."
        image="/images/quality-inspection.jpg"
        imageAlt="Quality coordinator reviewing clipboard in an organized food storage warehouse (illustrative image)"
        imageCaption="Illustrative photography. No external food safety certifications are claimed without official confirmation."
      />

      {/* Intro Editorial Split */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Quality-Conscious Approach
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Consistent Fundamentals Over Unverified Claims
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#525B58]">
                Responsible food warehousing depends on everyday habits: keeping floors and
                racking clean, stacking goods safely on pallets, separating incompatible
                commodities, and communicating openly about storage conditions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                We do not display unverified certificates or invented compliance seals. Any
                regulatory registrations, approvals, or specific compliance documentation
                relevant to a client&apos;s cargo are confirmed directly during enquiry.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE] p-3">
                <img
                  src="/images/cat-rice.jpg"
                  alt="Neatly palletized rice bags inside a clean dry warehouse aisle (illustrative image)"
                  className="aspect-[16/10] w-full rounded-sm object-cover"
                  loading="lazy"
                />
                <p className="mt-3 px-2 text-xs italic text-[#525B58]">
                  Elevated pallet organization and clean aisle spacing (illustrative image).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Six Quality Pillars */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-28">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              Core Focus Areas
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              Six Pillars of Responsible Storage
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
              <strong>Certifications &amp; Compliance Statement:</strong> Warda Al Ard
              Trading LLC intentionally avoids displaying third-party certification badges
              until verified documentation is provided for publication. Businesses requiring
              specific compliance or inspection details are encouraged to contact our team
              directly.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        headline="Have Specific Quality or Handling Requirements?"
        description="Reach out to Warda Al Ard Trading LLC to discuss your product handling expectations and confirm suitability."
      />
    </>
  );
}

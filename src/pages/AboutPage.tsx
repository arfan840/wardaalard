import { Compass, Eye, ShieldCheck, Target } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { coreValues } from '../data/content';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Foodstuff Distributor & Trading Company UAE"
        description="Learn about Warda Al Ard Trading LLC, our mission, vision, core values, and commitment to reliable wholesale foodstuff distribution in the UAE."
        path="/about"
      />

      <PageHero
        eyebrow="About Us"
        title="Connecting Reliable Suppliers With Commercial Buyers"
        description="Warda Al Ard Trading LLC is a wholesale foodstuff trading and distribution company focused on consistent supply, transparent communication, and long-term trade relationships in the UAE."
        image="/images/about-corporate.jpg"
        imageAlt="Contemporary commercial food distribution facility exterior (illustrative image)"
        imageCaption="Exterior architecture imagery is illustrative of commercial trading hubs."
      />

      {/* Company Overview & Who We Are */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Company Overview
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] text-[#173F32] sm:text-4xl">
                Who We Are
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525B58]">
                <p>
                  Warda Al Ard Trading LLC operates in wholesale foodstuff trading and
                  distribution in the United Arab Emirates. Rather than running a retail
                  grocery checkout, our team serves commercial buyers, supermarkets,
                  wholesalers, catering suppliers, and regional trade partners.
                </p>
                <p>
                  Our active product focus features fast-moving staples including bulk 5 kg
                  cartons of Emirati and premium dates, concentrated tomato paste in tin and
                  glass-jar formats, and durum wheat pasta &amp; spaghetti—alongside enquiries
                  for meat, rice, flour, sugar, cooking oil, milk &amp; dairy, and
                  non-alcoholic beverages.
                </p>
                <p>
                  Every trade enquiry is handled honestly: we confirm exact brand options,
                  pack sizes, batch shelf life, MOQ, cold-chain requirements (where
                  applicable), and delivery scheduling directly before any commitment.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE] p-3 shadow-sm">
                <img
                  src="/images/prod-dates-packed.jpg"
                  alt="Neatly packed bulk dates in a food-grade lined wholesale carton"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <p className="font-serif text-xl font-semibold text-[#173F32]">
                    &ldquo;Sourcing Quality. Supplying Food. Building Trust.&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-[#525B58]">
                    Warda Al Ard Trading LLC · Actual wholesale dates carton photography
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-24">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/12 bg-white p-8 shadow-sm sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#173F32] text-[#DFC99A]">
                  <Target className="h-5 w-5" />
                </div>
                <span className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#61966A]">
                  Our Mission
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32]">
                  Dependable Wholesale Supply
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                  &ldquo;To supply commercial buyers with dependable foodstuff products
                  through responsible sourcing, organized warehousing, attentive handling, and
                  transparent wholesale service.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/12 bg-[#173F32] p-8 text-[#F7F5EE] shadow-sm sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C5A56A]/20 text-[#DFC99A] ring-1 ring-[#C5A56A]/45">
                  <Eye className="h-5 w-5" />
                </div>
                <span className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#DFC99A]">
                  Our Vision
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  A Trusted Distribution Partner
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#F7F5EE]/85">
                  &ldquo;To establish Warda Al Ard Trading LLC as a trusted foodstuff
                  distribution partner in the UAE and wider region through reliability,
                  product integrity, and long-term business relationships.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              Our Core Values
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              Principles That Guide Our Trade
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 70}>
                <div className="flex h-full flex-col rounded-sm border-t-2 border-[#C5A56A] bg-[#F7F5EE] p-7">
                  <span className="font-serif text-2xl font-semibold text-[#C5A56A]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#173F32]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525B58]">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Distribution Philosophy */}
      <section className="border-t border-[#173F32]/10 bg-[#F7F5EE] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 sm:p-10">
                <ShieldCheck className="h-7 w-7 text-[#61966A]" strokeWidth={1.7} />
                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#173F32]">
                  Commitment to Product Care
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                  From food-grade liners inside bulk date cartons to sealed tomato paste
                  tins and clearly dated pasta packs, we emphasize packaging integrity and
                  hygienic handling. Any product-specific compliance documents, lab reports,
                  or Halal certificates are verified and shared directly per consignment.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 sm:p-10">
                <Compass className="h-7 w-7 text-[#C5A56A]" strokeWidth={1.7} />
                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#173F32]">
                  Sourcing &amp; Supply Philosophy
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                  Good distribution is consistency: matching commercial buyers with practical
                  pack formats, keeping dry and chilled lines clearly separated, and
                  communicating realistic timelines without overpromising. That discipline
                  keeps repeat orders smooth for everyone involved.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

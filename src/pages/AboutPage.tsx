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
        title="About Us | Food Storage Company UAE"
        description="Learn about Warda Al Ard Trading LLC, our mission, vision, core values, and commitment to organized, quality-focused food storage operations in the UAE."
        path="/about"
      />

      <PageHero
        eyebrow="About Us"
        title="Dependable Stewardship for Essential Food Commodities"
        description="Warda Al Ard Trading LLC is dedicated to professional, organized food storage and warehousing services designed to support commercial businesses in the United Arab Emirates."
        image="/images/about-corporate.jpg"
        imageAlt="Modern food warehousing facility exterior in the UAE (illustrative image)"
        imageCaption="Photography is illustrative of commercial food warehousing environments."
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
                  Warda Al Ard Trading LLC operates in the food storage and warehousing sector
                  in the United Arab Emirates. Rather than acting as a retail grocery or
                  consumer storefront, our business focuses on supporting commercial food
                  storage requirements through orderly, quality-conscious practices.
                </p>
                <p>
                  We believe trustworthy warehousing starts with honest communication:
                  understanding each business&apos;s commodity type, packaging format, and
                  storage environment needs before confirming suitability and availability.
                </p>
                <p>
                  Whether partners are enquiring about dry food staples such as rice, flour,
                  sugar, cooking oil, and non-alcoholic beverages, or asking about
                  temperature-controlled options for meat and dairy products, we handle every
                  discussion with clarity and professionalism.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE] p-3 shadow-sm">
                <img
                  src="/images/quality-inspection.jpg"
                  alt="Warehouse coordinator reviewing inventory in a clean food storage aisle (illustrative image)"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <p className="font-serif text-xl font-semibold text-[#173F32]">
                    &ldquo;Preserving Quality. Protecting Food. Building Trust.&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-[#525B58]">
                    Warda Al Ard Trading LLC · Illustrative imagery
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
                  Purposeful Food Storage
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                  &ldquo;To provide dependable food storage solutions through responsible
                  storage practices, organized operations and a commitment to maintaining
                  product quality.&rdquo;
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
                  A Trusted Industry Name
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#F7F5EE]/85">
                  &ldquo;To establish Warda Al Ard Trading LLC as a trusted name in the food
                  storage industry through reliability, professionalism and long-term business
                  relationships.&rdquo;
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
              Principles That Guide Our Work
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

      {/* Commitment to Quality & Storage Philosophy */}
      <section className="border-t border-[#173F32]/10 bg-[#F7F5EE] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 sm:p-10">
                <ShieldCheck className="h-7 w-7 text-[#61966A]" strokeWidth={1.7} />
                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#173F32]">
                  Our Commitment to Quality
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                  Food storage carries a clear responsibility. We prioritize clean warehouse
                  upkeep, careful product handling, and logical pallet organization to help
                  protect incoming and stored goods. Where specialized certifications,
                  temperature controls, or regulatory approvals are required for a specific
                  product, we verify and confirm exact details with our clients transparently.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 sm:p-10">
                <Compass className="h-7 w-7 text-[#C5A56A]" strokeWidth={1.7} />
                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#173F32]">
                  Our Storage Philosophy
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                  Good warehousing is quiet discipline: every pallet in its place, every
                  commodity matched to an appropriate environment, every aisle clear and
                  clean. By treating storage fundamentals with consistent care, Warda Al Ard
                  Trading LLC aims to give commercial businesses dependable support for their
                  food supply operations.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        headline="Ready to Discuss Your Food Storage Needs?"
        description="Speak with Warda Al Ard Trading LLC to verify current availability and explore suitable storage options."
      />
    </>
  );
}

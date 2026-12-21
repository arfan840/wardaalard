import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Layers,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { storageCategories, whyChooseUs } from '../data/content';
import { buildCategoryWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const iconMap = {
  shield: ShieldCheck,
  layers: Layers,
  handshake: Handshake,
  users: Users,
};

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Warda Al Ard Trading LLC | Food Storage & Warehousing Solutions UAE"
        description="Warda Al Ard Trading LLC provides reliable food storage and warehousing solutions in the United Arab Emirates. Enquire about dry food storage and commercial commodity warehousing."
        path="/"
      />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[84vh] items-center overflow-hidden bg-[#102D24] text-[#F7F5EE] lg:min-h-[88vh]">
        <img
          src="/images/hero-warehouse.jpg"
          alt="Modern organized commercial food storage warehouse interior with symmetrical pallet racking (illustrative image)"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
        />
        {/* Layered editorial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A21]/95 via-[#173F32]/82 to-[#173F32]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A21]/85 via-transparent to-[#0F2A21]/30" />
        <div className="bg-subtle-grid pointer-events-none absolute inset-0" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-3 rounded-full border border-[#C5A56A]/40 bg-[#102D24]/60 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A56A]" />
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#DFC99A]">
                Food Storage &amp; Warehousing · United Arab Emirates
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-100 font-serif text-[2.75rem] font-semibold leading-[1.06] text-white sm:text-6xl lg:text-[4.5rem]">
              Reliable Food Storage Solutions. Quality You Can Trust.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5EE]/86 sm:text-lg lg:text-[1.14rem]">
              At Warda Al Ard Trading LLC, we focus on dependable food storage solutions
              designed to support the handling and preservation of essential food commodities.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/storage-solutions"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#C5A56A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#173F32] transition-all duration-200 hover:bg-[#DFC99A] hover:shadow-lg"
              >
                Explore Our Storage Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#F7F5EE]/38 bg-[#102D24]/35 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5EE] backdrop-blur-sm transition-all duration-200 hover:border-[#DFC99A] hover:bg-[#F7F5EE]/12"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          {/* Subtle bottom architectural strip */}
          <div className="animate-fade-up animate-delay-300 mt-16 grid max-w-4xl grid-cols-1 gap-4 border-t border-[#F7F5EE]/15 pt-7 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#DFC99A]">
                Brand Promise
              </p>
              <p className="mt-1 font-serif text-lg text-white">
                Preserving Quality. Protecting Food.
              </p>
            </div>
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#DFC99A]">
                Business Focus
              </p>
              <p className="mt-1 font-serif text-lg text-white">
                Commercial Storage &amp; Warehousing
              </p>
            </div>
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#DFC99A]">
                Regional Market
              </p>
              <p className="mt-1 font-serif text-lg text-white">United Arab Emirates</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-sm bg-[#ECE8DB] shadow-[0_24px_55px_rgba(23,63,50,0.12)]">
                  <img
                    src="/images/about-corporate.jpg"
                    alt="Contemporary commercial food warehousing facility exterior in the UAE (illustrative image)"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[0.72rem] text-[#525B58]/80">
                  <span className="italic">Illustrative warehousing photography</span>
                  <span className="font-medium text-[#173F32]">UAE Commercial Focus</span>
                </div>
                <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 hidden h-32 w-32 rounded-sm border border-[#C5A56A]/45 sm:block" />
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A56A]" />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  About Warda Al Ard Trading LLC
                </span>
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
                Your Trusted Partner in Food Storage
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#525B58]">
                Warda Al Ard Trading LLC is a food storage company in the United Arab Emirates
                focused on maintaining organized, reliable, and quality-conscious warehousing
                operations. We understand that food commodities represent vital commercial
                value and require thoughtful stewardship from arrival to dispatch.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                Proper storage practices and responsible handling help protect packaging
                integrity, maintain orderly inventory, and reduce avoidable waste. Our
                business is built around clear communication, practical warehousing
                organization, and honest confirmation of storage suitability for every enquiry.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#173F32]/10 py-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#61966A]" />
                  <div>
                    <p className="text-sm font-semibold text-[#173F32]">
                      Not a Retail or Grocery Store
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#525B58]">
                      Dedicated strictly to commercial food storage and warehousing enquiries.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C5A56A]" />
                  <div>
                    <p className="text-sm font-semibold text-[#173F32]">
                      Confirmed Upon Enquiry
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#525B58]">
                      Availability and specific facility requirements are verified directly.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2.5 rounded-sm bg-[#173F32] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F5EE] transition-colors hover:bg-[#102D24]"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 text-[#C5A56A]" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STORAGE CATEGORIES (7 CARDS) */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-28">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A56A]" />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  Storage Categories
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-[1.1] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
                Essential Food Commodity Storage
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                Explore the food storage categories open for commercial enquiries. Current
                availability, storage environment suitability, and terms are confirmed directly
                with our team.
              </p>
            </div>

            <Link
              to="/storage-solutions"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#173F32] transition-colors hover:text-[#61966A]"
            >
              View All Storage Solutions
              <ArrowUpRight className="h-4 w-4 text-[#C5A56A]" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {storageCategories.map((cat, idx) => (
              <Reveal
                key={cat.id}
                delay={idx * 60}
                className={idx === 6 ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <article
                  className={`group flex h-full overflow-hidden rounded-sm border border-[#173F32]/10 bg-white shadow-[0_8px_28px_rgba(23,63,50,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A56A]/60 hover:shadow-[0_18px_40px_rgba(23,63,50,0.1)] ${
                    idx === 6 ? 'flex-col md:flex-row' : 'flex-col'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#ECE8DB] ${
                      idx === 6 ? 'md:w-2/5' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        idx === 6 ? 'aspect-[4/3] md:aspect-auto' : ''
                      }`}
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 rounded-sm px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${
                        cat.storageType === 'Dry Storage'
                          ? 'bg-[#173F32]/88 text-[#F7F5EE]'
                          : 'bg-[#FFFFFF]/92 text-[#173F32] ring-1 ring-[#173F32]/20'
                      }`}
                    >
                      {cat.storageType}
                    </span>
                  </div>

                  <div className={`flex flex-1 flex-col p-6 ${idx === 6 ? 'justify-center md:p-8' : ''}`}>
                    <h3 className="font-serif text-2xl font-semibold text-[#173F32]">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B58]">
                      {cat.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#173F32]/8 pt-4">
                      <Link
                        to={`/storage-solutions#${cat.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#173F32] transition-colors hover:text-[#61966A]"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(cat.title))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#61966A] transition-colors hover:text-[#173F32]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-relaxed text-[#525B58]/80">
            Note: Category images are illustrative. Specific storage capability, temperature
            requirements, and active availability for each commodity are confirmed directly
            upon enquiry.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US (4 CARDS) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A56A]" />
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Why Choose Us
              </span>
              <span className="h-[1px] w-8 bg-[#C5A56A]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
              Built on Order, Care &amp; Reliability
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#525B58]">
              We approach food storage with professionalism and transparency, focusing on the
              fundamentals that matter to commercial partners.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 75}>
                  <div className="group flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-[#F7F5EE]/55 p-7 transition-all duration-300 hover:border-[#C5A56A]/65 hover:bg-white hover:shadow-[0_14px_34px_rgba(23,63,50,0.08)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#173F32] text-[#DFC99A] transition-colors group-hover:bg-[#61966A] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#173F32]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525B58]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <CtaBanner
        headline="Looking for Reliable Food Storage Solutions?"
        description="Connect with Warda Al Ard Trading LLC to discuss your food storage requirements."
        buttonLabel="Contact Us"
      />
    </>
  );
}

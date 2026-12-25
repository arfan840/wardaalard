import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  MessageCircle,
  Play,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { operationVideos, productCategories, whyChooseUs } from '../data/content';
import { buildCategoryWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const iconMap = {
  globe: Globe2,
  shield: ShieldCheck,
  truck: Truck,
  users: Users,
};

export function HomePage() {
  const featuredProducts = productCategories.filter((p) => p.featured);
  const additionalCommodities = productCategories.filter((p) => !p.featured);

  return (
    <>
      <SeoHead
        title="Warda Al Ard Trading LLC | Foodstuff Trading & Wholesale Distribution UAE"
        description="Warda Al Ard Trading LLC is a wholesale foodstuff distributor in the United Arab Emirates supplying bulk dates, tomato paste, pasta, meat, and essential food commodities."
        path="/"
      />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[84vh] items-center overflow-hidden bg-[#102D24] text-[#F7F5EE] lg:min-h-[88vh]">
        <img
          src="/images/hero-warehouse.jpg"
          alt="Organized wholesale food distribution warehouse interior (illustrative image)"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A21]/95 via-[#173F32]/84 to-[#173F32]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A21]/88 via-transparent to-[#0F2A21]/30" />
        <div className="bg-subtle-grid pointer-events-none absolute inset-0" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-3 rounded-full border border-[#C5A56A]/40 bg-[#102D24]/60 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A56A]" />
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#DFC99A]">
                Foodstuff Trading &amp; Wholesale Distribution · UAE
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-100 font-serif text-[2.75rem] font-semibold leading-[1.06] text-white sm:text-6xl lg:text-[4.45rem]">
              Dependable Foodstuff Distribution. Quality You Can Trust.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5EE]/86 sm:text-lg lg:text-[1.14rem]">
              Warda Al Ard Trading LLC connects commercial buyers, supermarkets, and regional
              traders with bulk dates, tomato paste, pasta, and essential food commodities—backed
              by quality-focused handling and reliable B2B service.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#C5A56A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#173F32] transition-all duration-200 hover:bg-[#DFC99A] hover:shadow-lg"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#F7F5EE]/38 bg-[#102D24]/35 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5EE] backdrop-blur-sm transition-all duration-200 hover:border-[#DFC99A] hover:bg-[#F7F5EE]/12"
              >
                Request Wholesale Quote
              </Link>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-300 mt-16 grid max-w-4xl grid-cols-1 gap-4 border-t border-[#F7F5EE]/15 pt-7 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#DFC99A]">
                Core Lines
              </p>
              <p className="mt-1 font-serif text-lg text-white">
                Dates · Tomato Paste · Pasta
              </p>
            </div>
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#DFC99A]">
                Business Model
              </p>
              <p className="mt-1 font-serif text-lg text-white">
                B2B Wholesale &amp; Bulk Supply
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
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative grid grid-cols-2 gap-3">
                <div className="col-span-2 overflow-hidden rounded-sm bg-[#ECE8DB] shadow-[0_20px_48px_rgba(23,63,50,0.12)]">
                  <img
                    src="/images/prod-dates-cartons.jpg"
                    alt="Wholesale 5 kg bulk cartons of dates ready for trade distribution"
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-sm bg-[#ECE8DB] shadow-md">
                  <img
                    src="/images/prod-tomato-paste.jpg"
                    alt="Nansa tomato paste in tin can and glass jar formats"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-sm bg-[#ECE8DB] shadow-md">
                  <img
                    src="/images/prod-pasta-arbella.jpg"
                    alt="Arbella 100 percent durum wheat spaghetti wholesale pack"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="mt-3 text-[0.72rem] italic text-[#525B58]/80">
                Actual wholesale product lines sourced &amp; distributed by Warda Al Ard Trading LLC.
              </p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A56A]" />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  About Warda Al Ard Trading LLC
                </span>
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
                Your Trusted Partner in Wholesale Food Distribution
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#525B58]">
                Warda Al Ard Trading LLC is a foodstuff trading and wholesale distribution
                company based in the United Arab Emirates. We supply essential food products
                to commercial buyers, retailers, hospitality kitchens, and regional trading
                partners.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                From hand-packed 5 kg bulk cartons of Emirati and premium dates to
                concentrated tomato paste and durum wheat pasta, we focus on clear product
                specifications, tidy carton handling, and honest communication on availability,
                MOQ, and delivery schedules.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#173F32]/10 py-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#61966A]" />
                  <div>
                    <p className="text-sm font-semibold text-[#173F32]">
                      B2B Wholesale Focus
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#525B58]">
                      Bulk cartons, mixed pallets &amp; commercial trade enquiries — no retail checkout.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C5A56A]" />
                  <div>
                    <p className="text-sm font-semibold text-[#173F32]">
                      Transparent Quotations
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#525B58]">
                      Current brands, shelf life, pack sizes &amp; pricing confirmed on request.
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

      {/* FEATURED PRODUCTS (CORE REAL LINES) */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-28">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A56A]" />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  Featured Product Lines
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-[1.1] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
                Core Wholesale Products
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#525B58]">
                Direct trade lines highlighted across our supplier and packing portfolio.
                Contact our team for live stock availability, pack counts, and wholesale rates.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#173F32] transition-colors hover:text-[#61966A]"
            >
              View Full Product Catalog
              <ArrowUpRight className="h-4 w-4 text-[#C5A56A]" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#173F32]/10 bg-white shadow-[0_10px_30px_rgba(23,63,50,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A56A]/65 hover:shadow-[0_18px_42px_rgba(23,63,50,0.12)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE8DB]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-sm px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${
                        item.isRealMedia
                          ? 'bg-[#173F32]/90 text-[#DFC99A]'
                          : 'bg-white/92 text-[#173F32] ring-1 ring-[#173F32]/20'
                      }`}
                    >
                      {item.isRealMedia ? 'Featured Line' : item.handlingType}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-semibold text-[#173F32]">
                      {item.title}
                    </h3>
                    {item.packFormats && (
                      <p className="mt-1 text-[0.72rem] font-medium text-[#61966A]">
                        {item.packFormats}
                      </p>
                    )}
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#525B58]">
                      {item.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#173F32]/8 pt-4">
                      <Link
                        to={`/products#${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#173F32] hover:text-[#61966A]"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(item.title))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#61966A] hover:text-[#173F32]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        RFQ
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REAL PACKING & OPERATIONS VIDEOS */}
      <section className="bg-[#173F32] py-20 text-[#F7F5EE] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A56A]" />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#DFC99A]">
                  Inside Our Supply Chain
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                Packing &amp; Production Highlights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F5EE]/78 sm:text-base">
                Real footage highlighting bulk dates hand-packing and concentrated tomato
                paste canning across our wholesale supply channels.
              </p>
            </div>
            <Link
              to="/distribution"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#DFC99A] hover:text-white"
            >
              See Distribution Overview
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {operationVideos.map((vid, idx) => (
              <Reveal key={vid.id} delay={idx * 90}>
                <div className="overflow-hidden rounded-sm border border-[#C5A56A]/25 bg-[#102D24]">
                  <div className="relative bg-black">
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#DFC99A]">
                      <Play className="h-3 w-3 fill-current" />
                      {vid.tag}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                      {vid.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F7F5EE]/75">
                      {vid.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL ESSENTIAL COMMODITIES (6 CATEGORIES) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A56A]" />
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Broader Commodity Enquiries
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl lg:text-[2.75rem]">
              Full Wholesale Commodity Range
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#525B58]">
              Alongside our featured lines, commercial buyers may enquire across natural
              frankincense, poultry, milk (powder &amp; fresh), grains, pulses, nuts, seeds,
              and everyday pantry staples.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {additionalCommodities.map((cat, idx) => (
              <Reveal key={cat.id} delay={(idx % 4) * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE]/45 transition-all duration-300 hover:border-[#C5A56A]/65 hover:bg-white hover:shadow-[0_14px_34px_rgba(23,63,50,0.08)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE8DB]">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 rounded-sm bg-[#173F32]/85 px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-[#F7F5EE] backdrop-blur-sm">
                      {cat.handlingType}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-semibold text-[#173F32]">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B58]">
                      {cat.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#173F32]/8 pt-4">
                      <Link
                        to={`/products#${cat.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#173F32] hover:text-[#61966A]"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(cat.title))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#61966A] hover:text-[#173F32]"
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

          <p className="mt-8 text-center text-xs text-[#525B58]/80">
            Note: Featured lines use real supplier/product media; broader commodity enquiry
            images are illustrative. Active availability, MOQ, and terms are confirmed directly.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-28">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A56A]" />
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Why Partner With Us
              </span>
              <span className="h-[1px] w-8 bg-[#C5A56A]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#173F32] sm:text-4xl lg:text-[2.85rem]">
              Built for Commercial Reliability
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 75}>
                  <div className="group flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-7 transition-all duration-300 hover:border-[#C5A56A]/65 hover:shadow-[0_14px_34px_rgba(23,63,50,0.08)]">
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

      <CtaBanner />
    </>
  );
}

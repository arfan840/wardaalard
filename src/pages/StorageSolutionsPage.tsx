import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Info,
  MessageCircle,
  Package,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import {
  productCategories,
  productGroupFilters,
  type ProductGroup,
} from '../data/content';
import { buildCategoryWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function StorageSolutionsPage() {
  const [activeGroup, setActiveGroup] = useState<'All' | ProductGroup>('All');

  const visibleItems =
    activeGroup === 'All'
      ? productCategories
      : productCategories.filter((c) => c.group === activeGroup);

  const featuredVisible = visibleItems.filter((c) => c.featured);
  const otherVisible = visibleItems.filter((c) => !c.featured);

  return (
    <>
      <SeoHead
        title="Products | Dates, Tomato Paste, Pasta, Frankincense, Grains & More UAE"
        description="Explore wholesale foodstuff products at Warda Al Ard Trading LLC: bulk dates, tomato paste, pasta, meat, chicken, milk (powder & fresh), frankincense, oats, corn, cashew, chickpeas, soybean, sesame, lentils, rice, flour, sugar, oil & beverages."
        path="/products"
      />

      <PageHero
        eyebrow="Wholesale Product Catalog"
        title="Essential Foodstuffs, Grains, Pulses & Trade Lines"
        description="Browse our full wholesale distribution portfolio — from real featured lines to bulk grains, pulses, nuts, natural resin, poultry, and dairy enquiries."
        image="/images/prod-dates-cartons.jpg"
        imageAlt="Wholesale bulk cartons of dates ready for commercial distribution"
        imageCaption="Featured lines display actual client/supplier media. Additional commodity visuals are illustrative."
      />

      {/* Sticky-style Filter Strip */}
      <section className="border-b border-[#173F32]/10 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {productGroupFilters.map((group) => {
              const isSelected = activeGroup === group;
              const count =
                group === 'All'
                  ? productCategories.length
                  : productCategories.filter((p) => p.group === group).length;

              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    isSelected
                      ? 'bg-[#173F32] text-[#F7F5EE]'
                      : 'bg-[#F7F5EE] text-[#173F32] hover:bg-[#EBF2EC]'
                  }`}
                >
                  <span>{group}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.62rem] ${
                      isSelected ? 'bg-[#C5A56A]/25 text-[#DFC99A]' : 'bg-white text-[#525B58]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-sm border border-[#173F32]/12 bg-[#EBF2EC]/60 p-4 text-xs leading-relaxed text-[#252B29]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#173F32]" />
            <p>
              <strong>Wholesale Notice:</strong> Available brands, origins, grades, pack
              weights, MOQ, chilled/frozen handling capability, and trade pricing are
              confirmed directly upon quotation.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Active Lines */}
      {featuredVisible.length > 0 && (
        <section className="bg-[#F7F5EE] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:space-y-16 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Core Active Range
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Featured Distribution Lines
              </h2>
            </div>

            {featuredVisible.map((cat, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={cat.id}>
                  <article
                    id={cat.slug}
                    className="scroll-mt-24 overflow-hidden rounded-sm border border-[#173F32]/12 bg-white shadow-[0_12px_36px_rgba(23,63,50,0.06)]"
                  >
                    <div className="grid items-stretch lg:grid-cols-12">
                      <div
                        className={`relative min-h-[280px] bg-[#ECE8DB] lg:col-span-5 ${
                          reversed ? 'lg:order-2' : ''
                        }`}
                      >
                        <img
                          src={cat.image}
                          alt={cat.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <span
                          className={`absolute top-4 left-4 rounded-sm px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${
                            cat.isRealMedia
                              ? 'bg-[#173F32]/90 text-[#DFC99A]'
                              : 'bg-white/95 text-[#173F32] ring-1 ring-[#173F32]/20'
                          }`}
                        >
                          {cat.isRealMedia ? 'Actual Product Photo' : cat.handlingType}
                        </span>
                      </div>

                      <div
                        className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12 ${
                          reversed ? 'lg:order-1' : ''
                        }`}
                      >
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#61966A]">
                          Featured 0{idx + 1} · {cat.handlingType}
                        </p>
                        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-[2.25rem]">
                          {cat.title}
                        </h3>
                        {cat.packFormats && (
                          <p className="mt-1.5 text-xs font-semibold text-[#9D7F47]">
                            Pack Formats: {cat.packFormats}
                          </p>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                          {cat.detailedDescription}
                        </p>

                        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                          {cat.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#252B29]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#61966A]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {cat.galleryImages && cat.galleryImages.length > 0 && (
                          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {cat.galleryImages.map((g) => (
                              <figure
                                key={g.src}
                                className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE]"
                              >
                                <img
                                  src={g.src}
                                  alt={g.alt}
                                  className="aspect-[4/3] w-full object-cover"
                                  loading="lazy"
                                />
                                <figcaption className="p-2 text-[0.65rem] leading-snug text-[#525B58]">
                                  {g.caption}
                                </figcaption>
                              </figure>
                            ))}
                          </div>
                        )}

                        <div className="mt-8 flex flex-col gap-3 border-t border-[#173F32]/10 pt-6 sm:flex-row sm:items-center">
                          <a
                            href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(cat.title))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#173F32] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] transition-colors hover:bg-[#102D24]"
                          >
                            <MessageCircle className="h-4 w-4 text-[#DFC99A]" />
                            WhatsApp RFQ
                          </a>
                          <Link
                            to={`/contact?category=${encodeURIComponent(
                              cat.enquiryOption
                            )}&type=${encodeURIComponent(cat.enquiryTypeOption)}`}
                            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#173F32]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#173F32] transition-colors hover:bg-[#F7F5EE]"
                          >
                            Request Wholesale Quote
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Commodity Grid */}
      {otherVisible.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  <Package className="h-3.5 w-3.5" />
                  <span>{activeGroup === 'All' ? 'Wholesale Commodity Range' : activeGroup}</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                  Grains, Pulses, Nuts, Resin, Poultry, Dairy &amp; Staples
                </h2>
              </div>
              <p className="text-xs text-[#525B58]">
                Showing {otherVisible.length} product categories (illustrative imagery).
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherVisible.map((cat, idx) => (
                <Reveal key={cat.id} delay={(idx % 6) * 45}>
                  <article
                    id={cat.slug}
                    className="scroll-mt-24 flex h-full flex-col overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE]/45 transition-all hover:border-[#C5A56A]/65 hover:bg-white hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE8DB]">
                      <img
                        src={cat.image}
                        alt={cat.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-sm px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.12em] ${
                          cat.handlingType === 'Ambient / Dry Goods'
                            ? 'bg-[#173F32]/86 text-[#F7F5EE]'
                            : 'bg-white/95 text-[#173F32] ring-1 ring-[#173F32]/20'
                        }`}
                      >
                        {cat.handlingType}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#9D7F47]">
                        {cat.group}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#173F32]">
                        {cat.title}
                      </h3>
                      {cat.packFormats && (
                        <p className="mt-1 text-[0.72rem] font-medium text-[#61966A]">
                          {cat.packFormats}
                        </p>
                      )}
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B58]">
                        {cat.detailedDescription}
                      </p>

                      {cat.galleryImages && cat.galleryImages.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 gap-2">
                          {cat.galleryImages.map((g) => (
                            <figure
                              key={g.src}
                              className="flex items-center gap-3 rounded-sm border border-[#173F32]/10 bg-white p-2"
                            >
                              <img
                                src={g.src}
                                alt={g.alt}
                                className="h-14 w-20 shrink-0 rounded-sm object-cover"
                                loading="lazy"
                              />
                              <figcaption className="text-[0.68rem] leading-snug text-[#525B58]">
                                {g.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}

                      <ul className="mt-4 space-y-1.5 border-t border-[#173F32]/8 pt-4 text-xs text-[#252B29]">
                        {cat.highlights.slice(0, 3).map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#61966A]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex items-center justify-between border-t border-[#173F32]/8 pt-4">
                        <Link
                          to={`/contact?category=${encodeURIComponent(
                            cat.enquiryOption
                          )}&type=${encodeURIComponent(cat.enquiryTypeOption)}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#173F32] hover:text-[#61966A]"
                        >
                          Request Quote
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(cat.title))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#61966A] hover:text-[#173F32]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}

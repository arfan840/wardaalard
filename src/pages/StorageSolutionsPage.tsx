import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Info,
  MessageCircle,
  Package,
  Snowflake,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { storageCategories } from '../data/content';
import { buildCategoryWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function StorageSolutionsPage() {
  const dryCategories = storageCategories.filter((c) => c.storageType === 'Dry Storage');
  const tempCategories = storageCategories.filter(
    (c) => c.storageType !== 'Dry Storage'
  );

  return (
    <>
      <SeoHead
        title="Storage Solutions | Dry & Food Warehousing UAE"
        description="Explore commercial food storage categories at Warda Al Ard Trading LLC, clearly distinguishing dry food storage (rice, flour, sugar, oil, beverages) from temperature-controlled enquiries (meat, milk & dairy)."
        path="/storage-solutions"
      />

      <PageHero
        eyebrow="Storage Solutions"
        title="Structured Storage Across Essential Food Categories"
        description="An overview of commercial food storage categories open for enquiry, clearly distinguishing ambient dry storage from refrigerated or frozen requirements."
        image="/images/hero-warehouse.jpg"
        imageAlt="Organized commercial food warehouse interior (illustrative image)"
        imageCaption="All category photographs are illustrative. Active storage capabilities are confirmed directly upon enquiry."
      />

      {/* Food Storage Overview & Clear Distinction */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              Food Storage Overview
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              Dry Food Storage vs. Temperature-Controlled Requirements
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#525B58]">
              Different food commodities require fundamentally different warehousing
              environments. Below, we clearly separate dry food storage categories from
              products that typically require refrigerated or frozen conditions so businesses
              can enquire accurately.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-sm border border-[#173F32]/12 bg-[#F7F5EE] p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#173F32] text-[#DFC99A]">
                    <Package className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F32]">
                    Dry Food Storage
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58]">
                  Ambient, indoor, palletized warehousing suited to shelf-stable commodities
                  such as rice, grains, flour, sugar, edible cooking oils, and sealed
                  non-alcoholic beverages. Focuses on cleanliness, orderly stacking, and
                  protection from direct sunlight and dust.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {dryCategories.map((c) => (
                    <a
                      key={c.id}
                      href={`#${c.slug}`}
                      className="rounded-sm bg-white px-3 py-1.5 text-xs font-medium text-[#173F32] ring-1 ring-[#173F32]/12 transition-colors hover:bg-[#173F32] hover:text-white"
                    >
                      {c.shortTitle}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="flex h-full flex-col rounded-sm border border-[#C5A56A]/45 bg-[#FFFFFF] p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#EBF2EC] text-[#173F32]">
                    <Snowflake className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#173F32]">
                    Refrigerated &amp; Frozen Storage Enquiries
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#525B58]">
                  Perishable items such as meat and chilled milk &amp; dairy products require
                  verified temperature-controlled environments strictly separated from dry
                  goods. Cold storage, freezing, temperature monitoring, and humidity-control
                  capabilities are confirmed only upon direct verification with our team.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tempCategories.map((c) => (
                    <a
                      key={c.id}
                      href={`#${c.slug}`}
                      className="rounded-sm bg-[#F7F5EE] px-3 py-1.5 text-xs font-medium text-[#173F32] ring-1 ring-[#173F32]/12 transition-colors hover:bg-[#173F32] hover:text-white"
                    >
                      {c.shortTitle}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#173F32]/12 bg-[#EBF2EC]/60 p-4 text-xs leading-relaxed text-[#252B29]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#173F32]" />
            <p>
              <strong>Important Verification Notice:</strong> Listing a category below does
              not guarantee current space availability or specialized cold-chain infrastructure.
              Please submit an enquiry so Warda Al Ard Trading LLC can confirm exact facility
              suitability for your cargo.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Category Sections */}
      <section className="bg-[#F7F5EE] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:space-y-16 lg:px-8">
          {storageCategories.map((cat, idx) => {
            const reversed = idx % 2 === 1;
            const headingTitle =
              cat.id === 'rice' ? 'Rice and Grain Storage' : cat.title;

            return (
              <Reveal key={cat.id}>
                <article
                  id={cat.slug}
                  className="scroll-mt-24 overflow-hidden rounded-sm border border-[#173F32]/10 bg-white shadow-[0_10px_32px_rgba(23,63,50,0.05)]"
                >
                  <div className="grid items-stretch lg:grid-cols-12">
                    <div
                      className={`relative min-h-[260px] bg-[#ECE8DB] lg:col-span-5 ${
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
                          cat.storageType === 'Dry Storage'
                            ? 'bg-[#173F32]/90 text-[#F7F5EE]'
                            : 'bg-white/95 text-[#173F32] ring-1 ring-[#173F32]/20'
                        }`}
                      >
                        {cat.storageType}
                      </span>
                    </div>

                    <div
                      className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12 ${
                        reversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#61966A]">
                        Category 0{idx + 1} · {cat.storageType}
                      </p>
                      <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-[2.25rem]">
                        {headingTitle}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-[#525B58] sm:text-base">
                        {cat.detailedDescription}
                      </p>

                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {cat.considerations.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[#252B29]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#61966A]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-col gap-3 border-t border-[#173F32]/10 pt-6 sm:flex-row sm:items-center">
                        <a
                          href={buildWhatsAppUrl(buildCategoryWhatsAppMessage(cat.title))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#173F32] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] transition-colors hover:bg-[#102D24]"
                        >
                          <MessageCircle className="h-4 w-4 text-[#DFC99A]" />
                          Enquire on WhatsApp
                        </a>
                        <Link
                          to={`/contact?category=${encodeURIComponent(
                            cat.enquiryOption
                          )}&requirement=${encodeURIComponent(cat.storageRequirementOption)}`}
                          className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#173F32]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#173F32] transition-colors hover:bg-[#F7F5EE]"
                        >
                          Submit Storage Enquiry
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

      <CtaBanner
        headline="Need to Confirm Storage Suitability for Your Cargo?"
        description="Share your product category and estimated volume with Warda Al Ard Trading LLC for a clear commercial response."
      />
    </>
  );
}

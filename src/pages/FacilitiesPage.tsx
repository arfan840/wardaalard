import { Building2, ClipboardList, Globe2, Info, Play, ShieldCheck, Truck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';
import { operationVideos } from '../data/content';

const distributionPillars = [
  {
    title: 'Product Sourcing & Selection',
    icon: Globe2,
    text: 'Identifying dependable producers and suppliers across core food lines—including bulk dates, concentrated tomato paste, and durum wheat pasta—aligned with commercial buyer demand.',
  },
  {
    title: 'Hygienic Packing & Palletizing',
    icon: ClipboardList,
    text: 'Attention to food-grade poly-liners, neat carton stacking, stable shrink-wrapping, and legible batch/date labeling helps protect stock before dispatch.',
  },
  {
    title: 'Warehousing & Staging',
    icon: Building2,
    text: 'Dry ambient goods are stored cleanly indoors away from direct sunlight. Specific facility locations and pallet capacities are confirmed directly upon commercial enquiry.',
  },
  {
    title: 'Wholesale Order Fulfillment',
    icon: Truck,
    text: 'Coordinating carton-level, mixed-pallet, or bulk container orders with clear pre-loading checks and timely communication with buyers.',
  },
  {
    title: 'Cold-Chain Verification',
    icon: ShieldCheck,
    text: 'For temperature-sensitive enquiries such as meat and chilled dairy, dedicated refrigerated or frozen handling arrangements are confirmed per order before dispatch.',
  },
];

const realGallery = [
  {
    src: '/images/prod-dates-packed.jpg',
    title: 'Row-Packed Bulk Dates Carton',
    caption: 'Actual product photo — food-grade poly-lined 5 kg wholesale dates carton.',
    alt: 'Hand-packed glossy dark dates inside lined wholesale carton',
  },
  {
    src: '/images/prod-dates-emirati.jpg',
    title: 'Natural Emirati Dates Stock',
    caption: 'Actual product photo — stacked 5 kg Natural Emirati Dates bulk cartons.',
    alt: 'Stacked 5 kg cartons of Saad Al Foah Natural Emirati Dates',
  },
  {
    src: '/images/prod-tomato-paste.jpg',
    title: 'Tomato Paste Tin & Glass Formats',
    caption: 'Actual product photo — Nansa concentrated tomato paste packaging.',
    alt: 'Nansa tomato paste in tin can and glass jar formats',
  },
  {
    src: '/images/prod-pasta-uae.jpg',
    title: 'Shelf-Ready Pasta Cartons',
    caption: 'Actual product photo — UAE-made spaghetti packs inside master box.',
    alt: 'UAE-produced Angelina Pasta Bella spaghetti packs in wholesale box',
  },
  {
    src: '/images/prod-dates-top.jpg',
    title: 'Overhead Carton Quality View',
    caption: 'Actual product photo — bulk whole dates packed in poly-lined carton.',
    alt: 'Overhead view of whole glossy dates packed in lined bulk carton',
  },
  {
    src: '/images/prod-dates-closeup.jpg',
    title: 'Row-Packed Dates Close-Up',
    caption: 'Actual product photo — uniform dark dates aligned for wholesale presentation.',
    alt: 'Close-up of uniform dark dates packed neatly in rows',
  },
  {
    src: '/images/prod-pasta-spec.jpg',
    title: 'Pasta Nutrition & Batch Labeling',
    caption: 'Actual product photo — clear expiry and barcode marking on 500 g spaghetti.',
    alt: 'Back panel of Arbella 500 g spaghetti pack with nutrition and batch info',
  },
  {
    src: '/images/prod-meat-ref.jpg',
    title: 'Wholesale Meat Reference Banner',
    caption: 'Supplier reference visual — chilled carcass trade enquiry.',
    alt: 'Wholesale chilled meat carcasses reference banner',
  },
];

export function FacilitiesPage() {
  return (
    <>
      <SeoHead
        title="Distribution & Operations | Wholesale Food Supply UAE"
        description="See how Warda Al Ard Trading LLC manages wholesale foodstuff sourcing, packing, warehousing, and distribution across the UAE, featuring real packing & canning footage."
        path="/distribution"
      />

      <PageHero
        eyebrow="Distribution & Operations"
        title="From Sourcing & Packing to Wholesale Delivery"
        description="An inside look at the packing, canning, handling, and logistics workflow supporting our foodstuff distribution across the United Arab Emirates."
        image="/images/facilities-interior.jpg"
        imageAlt="Modern food distribution warehouse aisle (illustrative image)"
        imageCaption="Note: Product photos and videos on this page are real supply-chain media; warehouse architecture shots are illustrative."
      />

      {/* Transparency Strip */}
      <section className="border-b border-[#173F32]/10 bg-[#EBF2EC]/70 py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 text-xs leading-relaxed text-[#173F32] sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
          <p>
            <strong>Media Note:</strong> Dates packing, tomato paste canning videos, and
            product carton photos are real supplier/product media. Wide warehouse architecture
            images are <em>illustrative</em>; exact warehouse locations are shared directly
            during trade enquiries.
          </p>
        </div>
      </section>

      {/* Distribution Pillars */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-24">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              How We Operate
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              End-to-End Distribution Focus
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {distributionPillars.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <Reveal
                  key={sec.title}
                  delay={idx * 60}
                  className={idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <div className="flex h-full flex-col rounded-sm border border-[#173F32]/10 bg-white p-8 transition-colors hover:border-[#C5A56A]/65">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#173F32] text-[#DFC99A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#173F32]">
                      {sec.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525B58]">{sec.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="bg-[#173F32] py-20 text-[#F7F5EE] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#DFC99A]">
              Operations Video Reel
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Bulk Packing &amp; Production Line Footage
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {operationVideos.map((vid) => (
              <div
                key={vid.id}
                className="overflow-hidden rounded-sm border border-[#C5A56A]/25 bg-[#102D24]"
              >
                <video
                  src={vid.src}
                  poster={vid.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[16/10] w-full bg-black object-cover"
                />
                <div className="p-6">
                  <div className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#DFC99A]">
                    <Play className="h-3 w-3 fill-current" />
                    {vid.tag}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                    {vid.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F7F5EE]/75">{vid.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Product Photo Gallery */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Real Media Showcase
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Product &amp; Carton Gallery
              </h2>
            </div>
            <p className="max-w-sm text-xs text-[#525B58]">
              Real photos illustrating the packaging, grade, and trade presentation of our
              active product lines.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {realGallery.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <figure className="overflow-hidden rounded-sm border border-[#173F32]/10 bg-[#F7F5EE]">
                  <div className="overflow-hidden bg-[#ECE8DB]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="font-serif text-xl font-semibold text-[#173F32]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs italic text-[#525B58]">{item.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        headline="Interested in Bulk Distribution or Container Orders?"
        description="Speak with Warda Al Ard Trading LLC to discuss lead times, loading schedules, and wholesale terms."
      />
    </>
  );
}

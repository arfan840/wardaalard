import { Building2, ClipboardList, Info, Layers, ShieldCheck, Truck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBanner } from '../components/CtaBanner';

const facilitySections = [
  {
    title: 'Storage Infrastructure',
    icon: Building2,
    text: 'Commercial food storage relies on sturdy, clean indoor structures, level flooring, clear access lanes, and properly arranged racking or pallet zones. Specific facility dimensions, site locations, and capacities are shared directly upon verified enquiry.',
  },
  {
    title: 'Warehouse Organization',
    icon: Layers,
    text: 'Structured zoning helps keep rice, flour, sugar, oils, and beverages separated and easy to locate. Clear aisle widths allow orderly movement of pallets while reducing the likelihood of accidental contact or damaged packaging.',
  },
  {
    title: 'Food Handling Practices',
    icon: Truck,
    text: 'Careful loading, pallet placement, and shrink-wrap stabilization help protect sacks, cartons, and drums throughout handling. We encourage practical, attentive handling standards suited to commercial food goods.',
  },
  {
    title: 'Storage Environment',
    icon: ClipboardList,
    text: 'Keeping storage spaces clean, sheltered from direct sun exposure, and well-ordered helps preserve outer packaging and product condition. Any specialized environmental requirement such as cooling or freezing is assessed and confirmed individually.',
  },
  {
    title: 'Quality Commitment',
    icon: ShieldCheck,
    text: 'Our approach emphasizes housekeeping discipline, visual packaging awareness, and transparent communication with every partner so goods are looked after responsibly during their time in storage.',
  },
];

const galleryItems = [
  {
    src: '/images/facilities-interior.jpg',
    title: 'Organized High-Bay Storage Aisles',
    caption: 'Illustrative stock imagery showing structured commercial pallet racking and loading bays.',
    alt: 'Wide modern food warehouse aisle with symmetrical pallet racks and safety markings (illustrative image)',
  },
  {
    src: '/images/facilities-handling.jpg',
    title: 'Pallet Handling & Movement',
    caption: 'Illustrative image representing clean indoor pallet handling practices.',
    alt: 'Electric reach forklift near neatly shrink-wrapped food pallets in a clean aisle (illustrative image)',
  },
  {
    src: '/images/about-corporate.jpg',
    title: 'Commercial Facility Architecture',
    caption: 'Illustrative exterior imagery — not a photograph of a specific named site.',
    alt: 'Contemporary minimalist commercial warehousing building exterior (illustrative image)',
  },
  {
    src: '/images/quality-inspection.jpg',
    title: 'Quality-Minded Walkthroughs',
    caption: 'Illustrative image highlighting attentive inventory and packaging review.',
    alt: 'Warehouse coordinator reviewing clipboard near organized food pallets (illustrative image)',
  },
];

export function FacilitiesPage() {
  return (
    <>
      <SeoHead
        title="Facilities | Commercial Food Warehouse UAE"
        description="Explore the warehousing approach, organization principles, and food handling environment promoted by Warda Al Ard Trading LLC. Imagery is illustrative."
        path="/facilities"
      />

      <PageHero
        eyebrow="Facilities"
        title="Modern Warehousing Approach & Storage Environment"
        description="Discover how structured infrastructure, clean aisles, and attentive food handling practices guide our approach to commercial food storage."
        image="/images/facilities-interior.jpg"
        imageAlt="Modern food warehousing aisles and indoor loading bay area (illustrative image)"
        imageCaption="Note: All facility photographs on this page are illustrative stock imagery."
      />

      {/* Illustrative Notice Banner */}
      <section className="border-b border-[#173F32]/10 bg-[#EBF2EC]/70 py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 text-xs leading-relaxed text-[#173F32] sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
          <p>
            <strong>Transparency Note:</strong> Because actual company facility photographs
            and verified site specifications are shared directly with enquiring partners, the
            visuals below are <em>illustrative imagery</em> representing modern commercial
            food warehousing standards — not fictional depictions of confirmed company premises.
          </p>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-sm bg-[#ECE8DB] shadow-[0_20px_50px_rgba(23,63,50,0.1)]">
                <img
                  src="/images/facilities-handling.jpg"
                  alt="Electric reach forklift operating near neatly wrapped commercial food pallets (illustrative image)"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-2.5 text-xs italic text-[#525B58]/80">
                Illustrative warehousing photography showing organized palletized handling.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Structured Operations
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Designed Around Order &amp; Cleanliness
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#525B58]">
                A dependable food storage environment begins with discipline: elevated
                pallets, clearly defined storage aisles, careful movement of goods, and
                consistent cleanliness. We prioritize these fundamentals so commercial
                clients can discuss their storage requirements with confidence.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#173F32]/10 pt-6">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#173F32]">
                    Site Location
                  </p>
                  <p className="mt-1 text-xs text-[#525B58]">
                    Confirmed directly upon commercial enquiry
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#173F32]">
                    Storage Capacity
                  </p>
                  <p className="mt-1 text-xs text-[#525B58]">
                    Verified based on current availability
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Five Pillars */}
      <section className="relative bg-[#F7F5EE] py-20 lg:py-24">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
              Core Facility Focus
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
              Key Pillars of Food Storage Operations
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {facilitySections.map((sec, idx) => {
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

      {/* Visual Gallery */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                Illustrative Gallery
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32] sm:text-4xl">
                Warehousing Environment Visuals
              </h2>
            </div>
            <p className="max-w-sm text-xs text-[#525B58]">
              Illustrative photography reflecting organized commercial food storage practices.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {galleryItems.map((item, idx) => (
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
        headline="Would You Like Verified Facility Details?"
        description="Contact our team to discuss warehouse location, space availability, and scheduling options directly."
      />
    </>
  );
}

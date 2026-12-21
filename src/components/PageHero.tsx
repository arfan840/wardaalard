interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imageCaption,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#173F32] text-[#F7F5EE]">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt || ''}
            className="absolute inset-0 h-full w-full object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102D24]/96 via-[#173F32]/88 to-[#173F32]/72" />
        </>
      )}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="animate-fade-up mb-5 inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C5A56A]" />
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#DFC99A]">
              {eyebrow}
            </span>
          </div>
          <h1 className="animate-fade-up animate-delay-100 font-serif text-4xl font-semibold leading-[1.08] text-[#FFFFFF] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#F7F5EE]/82 sm:text-lg">
            {description}
          </p>
          {imageCaption && (
            <p className="animate-fade-up animate-delay-300 mt-6 text-[0.72rem] italic text-[#F7F5EE]/55">
              {imageCaption}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

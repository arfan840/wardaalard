import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface CtaBannerProps {
  headline?: string;
  description?: string;
  buttonLabel?: string;
}

export function CtaBanner({
  headline = 'Looking for a Reliable Wholesale Food Distributor?',
  description = 'Connect with Warda Al Ard Trading LLC to request product specifications, MOQ, and current supply availability.',
  buttonLabel = 'Request a Quote',
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#173F32] py-20 text-[#F7F5EE] lg:py-24">
      <div className="bg-subtle-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#61966A]/18 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C5A56A]/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 rounded-sm border border-[#C5A56A]/25 bg-[#102D24]/55 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-2xl">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#DFC99A]">
              Wholesale &amp; Trade Enquiries
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F7F5EE]/80">{description}</p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A56A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173F32] transition-all hover:bg-[#DFC99A]"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#F7F5EE]/28 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] transition-colors hover:bg-[#F7F5EE]/10"
            >
              <MessageCircle className="h-4 w-4 text-[#61966A]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp with Warda Al Ard Trading LLC"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#173F32] px-4 py-3.5 text-sm font-medium text-[#F7F5EE] shadow-[0_12px_30px_rgba(23,63,50,0.32)] ring-1 ring-[#C5A56A]/45 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102D24] hover:shadow-[0_16px_36px_rgba(23,63,50,0.42)] sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-3.5 w-3.5 fill-white/15" strokeWidth={2.2} />
      </span>
      <span className="hidden pr-1 tracking-wide sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}

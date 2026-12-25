import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navLinks, productCategories } from '../data/content';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

export function Footer() {
  const socialEntries = [
    { label: 'LinkedIn', href: siteConfig.socialLinks.linkedin },
    { label: 'Instagram', href: siteConfig.socialLinks.instagram },
    { label: 'Facebook', href: siteConfig.socialLinks.facebook },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="relative overflow-hidden bg-[#173F32] text-[#F7F5EE]">
      <div className="bg-subtle-grid pointer-events-none absolute inset-0" />
      <div className="h-1 w-full bg-gradient-to-r from-[#C5A56A]/20 via-[#C5A56A] to-[#C5A56A]/20" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" aria-label={siteConfig.companyName}>
              <Logo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F7F5EE]/78">
              {siteConfig.tagline} Supporting commercial buyers, supermarkets, and trading
              partners across the United Arab Emirates with wholesale foodstuff distribution.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-[#C5A56A]">
              Foodstuff Trading &amp; Distribution — UAE
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-sm bg-[#F7F5EE]/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] ring-1 ring-[#C5A56A]/40 transition-colors hover:bg-[#C5A56A] hover:text-[#173F32]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A56A]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#F7F5EE]/80 transition-colors hover:text-[#DFC99A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A56A]">
              Product Categories
            </h3>
            <ul className="mt-5 space-y-2 text-sm">
              {productCategories.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products#${cat.slug}`}
                    className="text-[#F7F5EE]/80 transition-colors hover:text-[#DFC99A]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#DFC99A] hover:underline"
                >
                  View All {productCategories.length} Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A56A]">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#F7F5EE]/82">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A56A]" />
                <span>
                  {siteConfig.officeAddress.line1}
                  <br />
                  {siteConfig.officeAddress.city}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A56A]" />
                <div className="flex flex-col gap-1">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p.href}
                      href={`tel:${p.href}`}
                      className="transition-colors hover:text-[#DFC99A]"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A56A]" />
                <div className="flex flex-col gap-1">
                  {siteConfig.emails.map((addr) => (
                    <a
                      key={addr}
                      href={`mailto:${addr}`}
                      className="break-all transition-colors hover:text-[#DFC99A]"
                    >
                      {addr}
                    </a>
                  ))}
                </div>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F7F5EE]/55">
                Social Media
              </p>
              {socialEntries.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-3">
                  {socialEntries.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#F7F5EE]/80 underline-offset-4 hover:text-[#DFC99A] hover:underline"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-[#F7F5EE]/55">
                  LinkedIn · Instagram · Facebook (links pending confirmation)
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F7F5EE]/12 pt-7 text-xs text-[#F7F5EE]/62 sm:flex-row sm:items-center">
          <p>© 2026 Warda Al Ard Trading LLC. All Rights Reserved.</p>
          <p>
            Wholesale foodstuff trading &amp; distribution · Commercial B2B enquiries only.
          </p>
        </div>
      </div>
    </footer>
  );
}

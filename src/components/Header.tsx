import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { navLinks } from '../data/content';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#173F32]/10 bg-[#FFFFFF]/95 shadow-[0_6px_28px_rgba(23,63,50,0.06)] backdrop-blur-md'
          : 'border-b border-[#173F32]/8 bg-[#F7F5EE]/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-md transition-opacity hover:opacity-90"
          aria-label={`${siteConfig.companyName} — Home`}
        >
          <Logo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-md px-3 py-2 text-[0.84rem] font-medium tracking-[0.01em] transition-colors ${
                  isActive
                    ? 'text-[#173F32]'
                    : 'text-[#525B58] hover:text-[#173F32]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#C5A56A] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-[#173F32] px-5 py-2.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] transition-all duration-200 hover:bg-[#102D24] hover:shadow-md"
          >
            Get In Touch
            <ArrowRight className="h-3.5 w-3.5 text-[#C5A56A]" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#173F32]/15 bg-white text-[#173F32] transition-colors hover:bg-[#EBF2EC] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-[#173F32] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex min-h-full max-w-md flex-col px-6 py-8">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#C5A56A]">
            Navigation
          </p>
          <div className="flex flex-col divide-y divide-[#F7F5EE]/10 border-y border-[#F7F5EE]/10">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between py-4 font-serif text-2xl transition-colors ${
                    isActive ? 'text-[#DFC99A]' : 'text-[#F7F5EE] hover:text-[#DFC99A]'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 opacity-70" />
              </NavLink>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A56A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173F32] transition-colors hover:bg-[#DFC99A]"
            >
              Get In Touch
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#F7F5EE]/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EE] transition-colors hover:bg-[#F7F5EE]/10"
            >
              <MessageCircle className="h-4 w-4 text-[#61966A]" />
              WhatsApp Enquiry
            </a>
          </div>

          <div className="mt-auto pt-10 text-xs text-[#F7F5EE]/65">
            <p className="font-medium text-[#F7F5EE]">{siteConfig.companyName}</p>
            <p className="mt-1">{siteConfig.tagline}</p>
            <p className="mt-1">{siteConfig.country}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}

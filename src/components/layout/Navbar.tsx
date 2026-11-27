'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  Home,
  Users,
  Layers,
  Image as ImageIcon,
  GraduationCap,
  Phone,
} from 'lucide-react';
import { navLinks } from '@/data/navigation';
import { school } from '@/data/school';

const navIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  '/': Home,
  '/about': Users,
  '/programs': Layers,
  '/gallery': ImageIcon,
  '/admissions-contact': GraduationCap,
};

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.508 0-9.986 4.478-9.986 9.986 0 1.761.458 3.477 1.33 4.988l-1.375 5.026 5.153-1.352c1.458.796 3.102 1.218 4.878 1.218 5.508 0 9.986-4.478 9.986-9.986 0-5.508-4.478-9.986-9.986-9.986zm5.82 14.184c-.244.686-1.42 1.258-1.954 1.34-.498.077-1.144.11-3.327-.796-2.793-1.158-4.595-3.992-4.735-4.178-.14-.186-1.134-1.508-1.134-2.876 0-1.368.718-2.042.973-2.321.255-.279.557-.348.742-.348.186 0 .371.002.533.01.173.008.406-.066.634.483.244.588.835 2.038.907 2.186.072.148.12.322.022.518-.098.196-.147.318-.293.49-.147.172-.309.384-.442.515-.147.147-.301.307-.13.6.172.293.763 1.258 1.637 2.037 1.125.999 2.073 1.31 2.366 1.457.293.147.464.129.638-.071.173-.2.742-.862.94-1.158.197-.296.395-.247.662-.148.267.098 1.693.798 1.984.943.29.145.485.217.557.34.072.123.072.714-.172 1.4z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on pathname change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const whatsappEnquiryUrl = `https://wa.me/${school.whatsappClean}?text=${encodeURIComponent(
    'Hello EduNova Preschool, I would like to enquire about admission.'
  )}`;

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`pointer-events-auto rounded-full transition-all duration-300 border py-2 sm:py-2.5 px-3 sm:px-4 md:px-5 flex items-center justify-between ${scrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-[0_12px_36px_rgba(7,25,79,0.12)] border-gray-200/80'
            : 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(7,25,79,0.06)] border-gray-100/90'
            }`}
          aria-label="EduNova Preschool Navigation"
        >
          {/* Left: Official Logo + School Name & Tagline */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group focus:outline-hidden"
            aria-label="EduNova Preschool Home"
          >
            {/* Logo Image */}
            <div className="relative flex-shrink-0 flex items-center justify-center">
              <Image
                src="/logo/edunova-logo.png"
                alt="EduNova Preschool Logo"
                width={120}
                height={90}
                className="h-10 sm:h-11 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                priority
              />
            </div>

            {/* Subtle Vertical Divider */}
            <div className="hidden sm:block h-8 w-[1px] bg-gray-200/80 mx-0.5" />

            {/* School Name & Tagline */}
            <div className="flex flex-col justify-center">
              <span
                className="text-base sm:text-lg md:text-[1.12rem] font-bold text-[#07194F] tracking-tight leading-tight group-hover:text-[#FF3F68] transition-colors"
                style={{ fontFamily: 'var(--font-fredoka)' }}
              >
                EduNova Preschool
              </span>
              <span
                className="text-[10px] sm:text-[11px] font-bold text-[#16A34A] flex items-center gap-1 leading-none mt-0.5 tracking-wider"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                <span className="text-[10px] text-[#16A34A] opacity-90">🌱</span>
                <span>Play • Learn • Grow</span>
                <span className="text-[10px] text-[#16A34A] opacity-90">🌱</span>
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links with Soft Pill Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {navLinks
              .filter((link) => link.href !== '/admissions-contact')
              .map((link) => {
                const isActive = pathname === link.href;
                const Icon = navIcons[link.href];

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${isActive
                      ? 'text-[#FF5E1E] bg-[#FFF0E8] font-bold shadow-2xs'
                      : 'text-[#07194F] hover:text-[#FF5E1E] hover:bg-[#FFF5F0]/70'
                      }`}
                    style={{ fontFamily: 'var(--font-nunito)' }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {Icon && (
                      <Icon
                        size={17}
                        className={`stroke-[2.2] transition-colors ${isActive ? 'text-[#FF5E1E]' : 'text-[#07194F] opacity-75'
                          }`}
                      />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
          </div>

          {/* Right: CTA & WhatsApp Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5">
            {/* Thin vertical separator */}
            <div className="h-7 w-[1px] bg-gray-200/80 mr-1" />

            {/* Admissions Open Button with Playful Ray Doodle */}
            <div className="relative">
              {/* Playful Ray Doodle (matching design reference) */}
              <svg
                className="absolute -top-3.5 right-6 w-5 h-4 pointer-events-none text-[#FFBA08] overflow-visible"
                viewBox="0 0 20 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 12 L1 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M10 11 L10 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M17 12 L19 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>

              <Link
                href="/admissions-contact"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,94,30,0.32)] hover:shadow-[0_6px_20px_rgba(255,94,30,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-[#FF7A00] via-[#FF5E1E] to-[#FF385C] ${pathname === '/admissions-contact' ? 'ring-3 ring-[#FF5E1E]/40' : ''
                  }`}
                style={{ fontFamily: 'var(--font-nunito)' }}
                aria-current={pathname === '/admissions-contact' ? 'page' : undefined}
              >
                <GraduationCap size={18} className="text-white stroke-[2.2]" />
                <span>Admissions Open</span>
              </Link>
            </div>

            {/* WhatsApp Contact Circular Icon Button */}
            <a
              href={whatsappEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with EduNova Preschool on WhatsApp"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E8F8EE] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-200 shadow-2xs hover:scale-110 active:scale-95 group"
            >
              <WhatsAppIcon className="w-5 h-5 transition-transform group-hover:scale-110" />
            </a>
          </div>

          {/* Right Mobile: WhatsApp Quick Button + Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={whatsappEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E8F8EE] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-2xs"
            >
              <WhatsAppIcon className="w-4.5 h-4.5" />
            </a>

            <button
              className="p-2 sm:p-2.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[#07194F] transition-colors focus:outline-hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} className="text-[#07194F]" /> : <Menu size={20} className="text-[#07194F]" />}
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet Dropdown Card */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-nav-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="pointer-events-auto mt-2.5 rounded-3xl bg-white/98 backdrop-blur-xl border border-gray-100 shadow-[0_20px_50px_rgba(7,25,79,0.12)] p-4 sm:p-5 overflow-hidden"
            >
              <div className="space-y-1.5">
                {navLinks
                  .filter((link) => link.href !== '/admissions-contact')
                  .map((link) => {
                    const isActive = pathname === link.href;
                    const Icon = navIcons[link.href];

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${isActive
                          ? 'text-[#FF5E1E] bg-[#FFF0E8] font-bold shadow-2xs'
                          : 'text-[#07194F] hover:text-[#FF5E1E] hover:bg-gray-50'
                          }`}
                        style={{ fontFamily: 'var(--font-nunito)' }}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {Icon && (
                          <Icon
                            size={18}
                            className={`stroke-[2.2] ${isActive ? 'text-[#FF5E1E]' : 'text-[#07194F] opacity-75'
                              }`}
                          />
                        )}
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}

                {/* Mobile Admissions CTA Button */}
                <div className="pt-2">
                  <Link
                    href="/admissions-contact"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 px-5 rounded-2xl text-sm font-bold text-white shadow-md bg-gradient-to-r from-[#FF7A00] via-[#FF5E1E] to-[#FF385C] hover:opacity-95 active:scale-98 transition-all"
                    style={{ fontFamily: 'var(--font-nunito)' }}
                  >
                    <GraduationCap size={19} className="text-white stroke-[2.2]" />
                    <span>Admissions Open — Apply Now</span>
                  </Link>
                </div>

                {/* Mobile Direct Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#E8F8EE] text-[#16A34A] text-xs font-bold transition-colors hover:bg-[#dcfce7]"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${school.phone}`}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#F0FAFA] text-[#08BFC1] text-xs font-bold transition-colors hover:bg-[#e0f7f6]"
                  >
                    <Phone size={15} />
                    <span>Call School</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

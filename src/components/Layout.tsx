import { ReactNode, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ORG_INFO, RoutePath } from '../data/claireAidData';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: ReactNode;
}

const NAV_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Stories', path: '/stories' },
  { label: 'Get Involved', path: '/get-involved' },
  { label: 'Contact', path: '/contact' },
];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (path: RoutePath) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isNavActive = (path: RoutePath) => {
    if (path === '/programs' && currentPath.startsWith('/programs')) return true;
    if (path === '/stories' && (currentPath.startsWith('/stories') || currentPath === '/gallery'))
      return true;
    return currentPath === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111312]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Official Claire Aid Foundation Logo */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            aria-label="Claire Aid Foundation Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F] rounded-sm"
          >
            {!logoError ? (
              <img
                src={ORG_INFO.logoUrl}
                alt="Claire Aid Foundation"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            ) : (
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#111312]">
                Claire Aid
              </span>
            )}
          </a>

          {/* Zone 2: Concise single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#4A504D]"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.path);
              return (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F] rounded-sm ${
                    active ? 'text-[#0B6E4F] font-semibold' : 'hover:text-[#111312]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0B6E4F]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/donate"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/donate');
              }}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B6E4F]"
            >
              Donate Now
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E6E1] text-[#111312] hover:bg-[#F6F6F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E6E1] bg-white px-5 py-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.path);
              return (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  className={`block py-3 px-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0B6E4F]/10 text-[#0B6E4F] font-semibold'
                      : 'text-[#111312] hover:bg-[#F6F6F4]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#/gallery"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/gallery');
              }}
              className={`block py-3 px-3 rounded-lg text-sm font-medium transition-colors ${
                currentPath === '/gallery'
                  ? 'bg-[#0B6E4F]/10 text-[#0B6E4F] font-semibold'
                  : 'text-[#111312] hover:bg-[#F6F6F4]'
              }`}
            >
              Photo Gallery
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Institutional Footer */}
      <footer className="bg-[#0F1311] text-[#E6E8E6] border-t border-[#232825]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#232825]">
            {/* Brand & Identity */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/');
                }}
                className="inline-block"
              >
                {!logoError ? (
                  <span className="inline-flex items-center bg-white px-3 py-1.5 rounded-lg">
                    <img
                      src={ORG_INFO.logoUrl}
                      alt="Claire Aid Foundation"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-9 w-auto object-contain"
                    />
                  </span>
                ) : (
                  <span className="font-serif text-2xl font-semibold text-white tracking-tight">
                    Claire Aid Foundation
                  </span>
                )}
              </a>
              <p className="text-sm text-[#A5ACA8] leading-relaxed max-w-sm">
                {ORG_INFO.tagline}. Registered Nigerian NGO ({ORG_INFO.rcNumber}) based in Jos,
                Plateau State, advancing UN Sustainable Development Goals 1, 3, and 4.
              </p>
              <div className="pt-2 text-xs text-[#8D9591] space-y-1">
                <p>{ORG_INFO.headOffice}</p>
                <p className="tabular-nums">
                  {ORG_INFO.phone} · {ORG_INFO.emailPrimary}
                </p>
              </div>
            </div>

            {/* Organization Links */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8D9591]">
                Organization
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#/about"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/about');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    About & Leadership
                  </a>
                </li>
                <li>
                  <a
                    href="#/stories"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/stories');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Field Stories
                  </a>
                </li>
                <li>
                  <a
                    href="#/gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/gallery');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Photo Gallery
                  </a>
                </li>
              </ul>
            </div>

            {/* Programs Links */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8D9591]">
                Core Programs
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/programs/jebbu-miango-reads"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs/jebbu-miango-reads');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Jebbu Miango Reads (JMR)
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs/a-claire-christmas"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs/a-claire-christmas');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    A Claire Christmas
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs/trauma-healing"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs/trauma-healing');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Trauma Healing & Counselling
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs/caf-scholars"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs/caf-scholars');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    CAF Scholars Program
                  </a>
                </li>
                <li>
                  <a
                    href="#/programs/relief-outreach"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs/relief-outreach');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Relief & NFI Distributions
                  </a>
                </li>
              </ul>
            </div>

            {/* Action & Channels */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8D9591]">
                Take Action
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/donate"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/donate');
                    }}
                    className="text-[#5CE0B1] hover:text-white font-medium transition-colors inline-flex items-center gap-1"
                  >
                    Donate via Paystack or Zenith Bank
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="#/get-involved"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/get-involved');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Volunteer & Partner
                  </a>
                </li>
                <li>
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/contact');
                    }}
                    className="text-[#D4D8D5] hover:text-white transition-colors"
                  >
                    Contact Head Office
                  </a>
                </li>
              </ul>

              <div className="pt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8D9591] mb-2">
                  Follow Updates
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#A5ACA8]">
                  {ORG_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors underline underline-offset-4 decoration-[#3A423E]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D9591]">
            <p>
              © {new Date().getFullYear()} Claire Aid Foundation ({ORG_INFO.rcNumber}). All rights
              reserved.
            </p>
            <p className="tabular-nums">claireaid.org · Jos, Plateau State, Nigeria</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

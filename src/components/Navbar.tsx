import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/companyData';
import { KnrLogo } from './KnrLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/98 backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'border-[#CBD5E1] shadow-[0_2px_14px_rgba(9,43,80,0.08)]'
          : 'border-[#E2E8F0]'
      }`}
    >
      <div className="page-gutter flex h-[88px] items-center justify-between sm:h-[100px]">
        <a
          href="#home"
          onClick={closeMenu}
          className="rounded-sm focus-visible:outline-offset-4"
          aria-label="KNR Enterprises Home"
        >
          <KnrLogo size="sm" />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 xl:gap-10 lg:flex" aria-label="Primary Navigation">
          <ul className="flex items-center gap-8 xl:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative py-2 text-[16px] font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'text-[#092B50]'
                        : 'text-[#475569] hover:text-[#092B50]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute right-0 -bottom-[2px] left-0 h-[2.5px] rounded-full bg-[#164A78]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-[#164A78] px-7 py-3 text-[15.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#092B50]"
          >
            Get In Touch
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#CBD5E1] text-[#092B50] transition-colors hover:bg-[#EEF5FA] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-[#E2E8F0] bg-white lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="page-gutter py-4">
            <ul className="divide-y divide-[#F1F5F9]">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className={`block py-3 text-[15.5px] font-medium transition-colors ${
                        isActive
                          ? 'text-[#092B50]'
                          : 'text-[#475569] hover:text-[#092B50]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex w-full items-center justify-center rounded-md bg-[#164A78] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#092B50]"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

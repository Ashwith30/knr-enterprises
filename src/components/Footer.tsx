import { Mail, MapPin, Phone } from 'lucide-react';
import {
  COMPANY,
  MANAGEMENT_CONTACTS,
  NAV_LINKS,
} from '../data/companyData';
import { KnrLogo } from './KnrLogo';

export function Footer() {
  return (
    <footer className="w-full bg-[#061D36] text-white">
      <div className="page-gutter py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <KnrLogo layout="full" />
            </a>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#CBD5E1]">
              Dependable manpower supply and workforce solutions for businesses
              across Telangana and Andhra Pradesh.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white">
              <MapPin className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              <span>Service Locations: {COMPANY.locationsText}</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.14em] text-[#93C5FD] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* General contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.14em] text-[#93C5FD] uppercase">
              General Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-[#CBD5E1]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li className="text-[14px] italic text-[#CBD5E1]">
                {COMPANY.tagline}
              </li>
            </ul>
          </div>

          {/* Management emails */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-bold tracking-[0.14em] text-[#93C5FD] uppercase">
              Management Emails
            </h3>
            <ul className="mt-4 space-y-3 text-[14px]">
              {MANAGEMENT_CONTACTS.map((person) => (
                <li key={person.id}>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
                    {person.role}
                  </span>
                  <a
                    href={`mailto:${person.email}`}
                    className="mt-0.5 inline-flex items-center gap-2 break-all text-[#E2E8F0] transition-colors hover:text-white hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{person.email}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-7 text-[13.5px] text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COMPANY.copyrightYear} {COMPANY.displayName}. All Rights Reserved.
          </p>
          <p className="italic">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

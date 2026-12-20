import { ArrowRight, MapPin } from 'lucide-react';
import heroWorkforce from '../assets/hero-workforce.jpg';
import { COMPANY } from '../data/companyData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#092B50] lg:min-h-[calc(100vh-100px)]"
    >
      {/* Full-bleed background workforce photograph */}
      <img
        src={heroWorkforce}
        alt="Operations supervisor coordinating with uniformed workforce associates inside a modern warehouse facility"
        width={1200}
        height={900}
        className="absolute inset-0 h-full w-full object-cover object-center lg:object-[72%_center]"
      />

      {/* Smooth directional navy scrim for razor-sharp readability */}
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      {/* Main hero content */}
      <div className="page-gutter relative z-10 flex flex-1 items-center py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.14em] text-[#BFDBFE] uppercase">
            <span className="h-[1.5px] w-8 bg-[#BFDBFE]" aria-hidden="true" />
            {COMPANY.tagline}
          </p>

          <h1 className="font-display mt-6 text-[42px] leading-[1.1] font-semibold text-white sm:text-[54px] xl:text-[64px]">
            Reliable Manpower.
            <br />
            Stronger Businesses.
          </h1>

          <p className="mt-6 max-w-xl text-[18px] leading-[1.65] text-[#E2E8F0] sm:text-[19px]">
            KNR Enterprises provides dependable manpower supply solutions to
            businesses, helping organizations build efficient and reliable
            workforces.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-7 py-3.5 text-[15.5px] font-semibold text-[#092B50] shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-all duration-150 hover:bg-[#EEF5FA]"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-white/60 bg-white/5 px-7 py-3.5 text-[15.5px] font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:border-white hover:bg-white/15"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom full-width corporate info bar */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#061D36]/75 backdrop-blur-sm">
        <div className="page-gutter flex flex-col gap-3 py-5 text-[14.5px] text-[#E2E8F0] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 font-medium text-white">
            <MapPin className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
            <span>Serving businesses across {COMPANY.locationsText}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#CBD5E1]">
            <span className="text-[13px] tracking-[0.08em] uppercase text-[#93C5FD]">
              Current Clients:
            </span>
            <span className="font-semibold text-white">Hypermart by Zomato</span>
            <span aria-hidden="true">•</span>
            <span className="font-semibold text-white">Twills</span>
          </div>
        </div>
      </div>
    </section>
  );
}

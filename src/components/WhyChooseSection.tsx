import {
  Briefcase,
  CheckCircle2,
  Handshake,
  MapPin,
  MessageSquareText,
} from 'lucide-react';
import { COMPANY, WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/companyData';

function ReasonIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[#93C5FD]';
  switch (icon) {
    case 'check-circle':
      return <CheckCircle2 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'message-square':
      return <MessageSquareText className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[#092B50] py-20 text-white lg:py-28"
    >
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#164A78]/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="page-gutter relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                Why Choose KNR
              </p>
              <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-white sm:text-[42px]">
                Why Businesses Choose KNR
              </h2>
              <div className="mt-4 h-[2px] w-14 bg-[#93C5FD]" aria-hidden="true" />
              <p className="mt-6 max-w-md text-[17px] leading-[1.7] text-[#CBD5E1]">
                We approach every client requirement with professionalism,
                dependable coordination, and a genuine focus on long-term
                business reliability.
              </p>
            </div>

            <div className="mt-10 rounded-lg border border-white/15 bg-white/[0.06] p-6">
              <p className="font-display text-[20px] italic text-white">
                &ldquo;{COMPANY.tagline}&rdquo;
              </p>
              <p className="mt-2 text-[14px] text-[#CBD5E1]">
                Serving organizations across {COMPANY.locationsText}.
              </p>
            </div>
          </div>

          {/* Right column: two-column clean panel layout */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className={`rounded-lg border border-white/15 bg-white/[0.05] p-6 transition-colors duration-150 hover:bg-white/[0.09] ${
                  idx === WHY_CHOOSE_ITEMS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10">
                  <ReasonIcon icon={item.icon} />
                </div>
                <h3 className="font-display mt-4 text-[19px] font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#CBD5E1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

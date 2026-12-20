import { Handshake, ShieldCheck, Target } from 'lucide-react';
import retailOperations from '../assets/retail-operations.jpg';
import { ABOUT_VALUES, type ValueItem } from '../data/companyData';

function ValueIcon({ icon }: { icon: ValueItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[#164A78]';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'target':
      return <Target className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-white py-20 lg:py-28"
    >
      <div className="page-gutter">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: crisp framed documentary photograph */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                className="pointer-events-none absolute -right-4 -bottom-4 hidden h-full w-full rounded-lg bg-[#EEF5FA] lg:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-lg border border-[#DCE6F0] bg-[#EEF5FA] shadow-[0_8px_30px_rgba(9,43,80,0.08)]">
                <img
                  src={retailOperations}
                  alt="Retail operations supervisor briefing uniformed staff along organized store aisles"
                  width={1280}
                  height={720}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: warm corporate editorial narrative */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold tracking-[0.14em] text-[#164A78] uppercase">
              About Us
            </p>
            <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-[#092B50] sm:text-[42px]">
              About KNR Enterprises
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#164A78]" aria-hidden="true" />

            <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-[#334155]">
              <p>
                KNR Enterprises is a manpower supply company focused on providing
                dependable workforce solutions to businesses. We understand that
                the right workforce plays an important role in the smooth
                functioning and growth of every organization.
              </p>
              <p>
                Our focus is on connecting businesses with suitable manpower
                while maintaining professionalism, coordination, and reliability.
              </p>
              <p>
                Currently, we offer our manpower supply services across Telangana
                and Andhra Pradesh, with a commitment to building long-term
                business relationships.
              </p>
            </div>
          </div>
        </div>

        {/* Three horizontal values with refined top accent */}
        <div className="mt-16 grid gap-8 border-t border-[#E2E8F0] pt-12 md:grid-cols-3 lg:gap-12">
          {ABOUT_VALUES.map((value) => (
            <div key={value.id} className="flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#EEF5FA]">
                <ValueIcon icon={value.icon} />
              </div>
              <h3 className="font-display mt-5 text-[21px] font-semibold text-[#092B50]">
                {value.title}
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#475569]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

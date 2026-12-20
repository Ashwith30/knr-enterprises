import { MapPin } from 'lucide-react';
import { SERVICE_LOCATIONS } from '../data/companyData';

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="w-full border-y border-[#DCE6F0] bg-[#EEF5FA] py-20 lg:py-28"
    >
      <div className="page-gutter">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#164A78] uppercase">
            Service Locations
          </p>
          <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-[#092B50] sm:text-[42px]">
            Serving Across Telangana &amp; Andhra Pradesh
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-14 bg-[#164A78]" aria-hidden="true" />
          <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">
            KNR Enterprises currently provides manpower supply services across
            Telangana and Andhra Pradesh.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2">
          {SERVICE_LOCATIONS.map((location) => (
            <article
              key={location.id}
              className="card-elevated relative overflow-hidden rounded-lg border border-[#DCE6F0] bg-white p-9 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164A78]/50"
            >
              <span
                className="absolute top-0 right-0 left-0 h-[3px] bg-[#092B50]"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#EEF5FA]">
                  <MapPin className="h-5 w-5 text-[#164A78]" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="rounded-md bg-[#EEF5FA] px-3 py-1 text-[13px] font-bold tracking-[0.08em] text-[#092B50]">
                  {location.code}
                </span>
              </div>

              <h3 className="font-display mt-7 text-[28px] font-semibold text-[#092B50]">
                {location.name}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#475569]">
                {location.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

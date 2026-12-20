import { HypermartZomatoLogo, TwillsLogo } from './ClientLogos';

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="w-full bg-white py-20 lg:py-28"
    >
      <div className="page-gutter">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#164A78] uppercase">
            Our Clients
          </p>
          <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-[#092B50] sm:text-[42px]">
            Trusted By Our Clients
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-14 bg-[#164A78]" aria-hidden="true" />
          <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">
            We are proud to serve businesses and build professional relationships.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="card-elevated flex min-h-[210px] flex-col items-center justify-center rounded-lg border border-[#DCE6F0] bg-white px-8 py-12 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164A78]/50">
            <HypermartZomatoLogo />
            <p className="mt-5 text-[13px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
              Hypermart by Zomato
            </p>
          </div>

          <div className="card-elevated flex min-h-[210px] flex-col items-center justify-center rounded-lg border border-[#DCE6F0] bg-white px-8 py-12 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164A78]/50">
            <TwillsLogo />
            <p className="mt-5 text-[13px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
              Twills
            </p>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] text-[#64748B]">
          Displayed solely to identify current corporate clients served by KNR
          Enterprises. No endorsement or partnership beyond the client
          relationship is implied.
        </p>
      </div>
    </section>
  );
}

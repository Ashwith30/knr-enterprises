import {
  ArrowRight,
  Briefcase,
  Package,
  Sparkles,
  Store,
  Users,
  Warehouse,
} from 'lucide-react';
import { SERVICES, type ServiceIconKey } from '../data/companyData';

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const iconClass = 'h-6 w-6 text-[#092B50] transition-colors group-hover:text-white';
  switch (icon) {
    case 'store':
      return <Store className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    case 'warehouse':
      return <Warehouse className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full border-y border-[#DCE6F0] bg-[#EEF5FA] py-20 lg:py-28"
    >
      <div className="page-gutter">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#164A78] uppercase">
            Our Services
          </p>
          <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-[#092B50] sm:text-[42px]">
            Our Manpower Solutions
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-14 bg-[#164A78]" aria-hidden="true" />
          <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">
            Workforce support designed around your business requirements.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group card-elevated flex flex-col rounded-lg border border-[#DCE6F0] bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164A78]/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#EEF5FA] transition-colors duration-200 group-hover:bg-[#092B50]">
                <ServiceIcon icon={service.icon} />
              </div>
              <h3 className="font-display mt-6 text-[22px] font-semibold text-[#092B50]">
                {service.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#475569]">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#164A78] transition-colors hover:text-[#092B50]"
          >
            Need a specific manpower requirement? Contact our team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

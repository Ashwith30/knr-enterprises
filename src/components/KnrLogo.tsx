import knrEmblem from '../assets/knr-emblem.png';
import knrFullLogo from '../assets/knr-logo.png';
import { COMPANY } from '../data/companyData';

interface KnrLogoProps {
  variant?: 'light' | 'dark';
  layout?: 'horizontal' | 'full';
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function KnrLogo({
  variant = 'dark',
  layout = 'horizontal',
  showTagline = false,
  size = 'md',
}: KnrLogoProps) {
  const isLight = variant === 'light';

  if (layout === 'full') {
    return (
      <div className="inline-block rounded-md bg-white p-3.5 shadow-[0_4px_18px_rgba(0,0,0,0.18)]">
        <img
          src={knrFullLogo}
          alt="KNR Enterprises — We Supply All Kinds of Manpower"
          width={720}
          height={667}
          className="h-32 w-auto object-contain sm:h-36"
        />
      </div>
    );
  }

  const imgSize = size === 'sm' ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-16 w-16';

  return (
    <div className="inline-flex items-center gap-4 select-none">
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-sm ${imgSize} ${
          isLight ? 'bg-white p-1' : 'bg-white'
        }`}
      >
        <img
          src={knrEmblem}
          alt="KNR Enterprises logo"
          width={359}
          height={359}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.03em] ${
            size === 'sm' ? 'text-[21px] sm:text-[24px]' : 'text-[24px]'
          } ${isLight ? 'text-white' : 'text-[#092B50]'}`}
        >
          {COMPANY.name}
        </span>
        <span
          className={`mt-1.5 text-[11.5px] font-medium italic tracking-[0.03em] sm:text-[12.5px] ${
            isLight ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {showTagline ? COMPANY.tagline : 'We Supply All Kinds of Manpower'}
        </span>
      </div>
    </div>
  );
}

export function HypermartZomatoLogo() {
  return (
    <div
      className="flex flex-col items-center justify-center select-none"
      role="img"
      aria-label="Hypermart by Zomato"
    >
      <svg
        viewBox="0 0 360 110"
        className="h-16 w-auto max-w-full sm:h-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <text
          x="180"
          y="58"
          textAnchor="middle"
          fill="#E23744"
          fontFamily="'Source Sans 3', Helvetica, Arial, sans-serif"
          fontSize="58"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="-1"
        >
          hypermart
        </text>
        <line x1="108" y1="79" x2="136" y2="79" stroke="#CBD5E1" strokeWidth="1.2" />
        <text
          x="180"
          y="84"
          textAnchor="middle"
          fill="#1E293B"
          fontFamily="'Source Sans 3', Helvetica, Arial, sans-serif"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="3.8"
        >
          BY <tspan fill="#E23744" fontStyle="italic" fontWeight="700" letterSpacing="2">ZOMATO</tspan>
        </text>
        <line x1="224" y1="79" x2="252" y2="79" stroke="#CBD5E1" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function TwillsLogo() {
  return (
    <div
      className="flex flex-col items-center justify-center select-none"
      role="img"
      aria-label="Twills"
    >
      <svg
        viewBox="0 0 320 110"
        className="h-16 w-auto max-w-full sm:h-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="translate(38, 22)">
          <rect x="0" y="0" width="52" height="52" rx="4" fill="#262626" />
          <path d="M12 14H40V21H30V41H22V21H12V14Z" fill="#FFFFFF" />
          <rect x="30" y="34" width="10" height="7" fill="#FD6B1D" />
        </g>
        <text
          x="108"
          y="63"
          fill="#262626"
          fontFamily="'Source Sans 3', Helvetica, Arial, sans-serif"
          fontSize="48"
          fontWeight="700"
          letterSpacing="3.2"
        >
          TWILLS
        </text>
        <rect x="109" y="71" width="170" height="2.5" fill="#FD6B1D" />
      </svg>
    </div>
  );
}

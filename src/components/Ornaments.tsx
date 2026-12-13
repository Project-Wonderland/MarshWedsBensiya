export function MonogramBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center drop-shadow-[0_8px_18px_rgba(19,46,34,0.16)] ${className}`}
    >
      {/* Clean Round Emerald & Champagne-Gold Monogram Medallion */}
      <svg
        viewBox="0 0 120 120"
        className="w-20 h-20 md:w-[5.5rem] md:h-[5.5rem] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="monogramGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7E7B8" />
            <stop offset="48%" stopColor="#C8A256" />
            <stop offset="100%" stopColor="#856327" />
          </linearGradient>
          <radialGradient id="monogramEmerald" cx="35%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#244E3A" />
            <stop offset="58%" stopColor="#132E22" />
            <stop offset="100%" stopColor="#0A1D13" />
          </radialGradient>
        </defs>

        {/* Subtle outer dashed ring */}
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke="url(#monogramGold)"
          strokeWidth="0.95"
          strokeDasharray="2.5 3.5"
          strokeOpacity="0.72"
        />

        {/* Core Deep Emerald Round Medallion */}
        <circle
          cx="60"
          cy="60"
          r="49"
          fill="url(#monogramEmerald)"
          stroke="url(#monogramGold)"
          strokeWidth="1.75"
        />
        <circle
          cx="60"
          cy="60"
          r="44.5"
          fill="none"
          stroke="#EAD498"
          strokeWidth="0.75"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Monogram Text Centered Inside Medallion */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-serif text-base md:text-[1.15rem] font-medium text-[#F5E4B5] tracking-[0.12em] flex items-center gap-0.5 leading-none">
          <span>A</span>
          <span className="text-xs font-script text-[#E0C173] italic px-0.5">
            &amp;
          </span>
          <span>B</span>
        </span>
        <span className="text-[8px] uppercase tracking-[0.3em] text-[#E0C173]/90 font-medium font-sans mt-0.5">
          2027
        </span>
      </div>
    </div>
  );
}

export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-6 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-16 sm:w-24 md:w-32 bg-gradient-to-r from-transparent via-[#C5A059]/55 to-[#B58D3E]/95" />
      <svg
        className="w-12 h-5 text-[#B58D3E] shrink-0"
        viewBox="0 0 64 24"
        fill="none"
      >
        {/* Left delicate leaf sprig */}
        <path
          d="M4 12 C12 12 18 12 24 12"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeOpacity="0.78"
        />
        <path
          d="M12 12 C14 7.5 18 6 21 8.5 C18.5 11 15.5 12 12 12 Z"
          fill="currentColor"
          fillOpacity="0.52"
        />
        <path
          d="M12 12 C14 16.5 18 18 21 15.5 C18.5 13 15.5 12 12 12 Z"
          fill="currentColor"
          fillOpacity="0.34"
        />

        {/* Center quatrefoil blossom */}
        <path
          d="M32 3.5 C34 8 36 10 40.5 12 C36 14 34 16 32 20.5 C30 16 28 14 23.5 12 C28 10 30 8 32 3.5 Z"
          stroke="currentColor"
          strokeWidth="1.05"
          fill="#FFFDF9"
        />
        <circle cx="32" cy="12" r="1.9" fill="currentColor" />

        {/* Right delicate leaf sprig */}
        <path
          d="M60 12 C52 12 46 12 40 12"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeOpacity="0.78"
        />
        <path
          d="M52 12 C50 7.5 46 6 43 8.5 C45.5 11 48.5 12 52 12 Z"
          fill="currentColor"
          fillOpacity="0.52"
        />
        <path
          d="M52 12 C50 16.5 46 18 43 15.5 C45.5 13 48.5 12 52 12 Z"
          fill="currentColor"
          fillOpacity="0.34"
        />
      </svg>
      <span className="h-[1px] w-16 sm:w-24 md:w-32 bg-gradient-to-l from-transparent via-[#C5A059]/55 to-[#B58D3E]/95" />
    </div>
  );
}

export function SectionEyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center gap-2.5 sm:gap-3.5 mb-3.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-[1px] w-5 sm:w-12 shrink-0 bg-gradient-to-r from-transparent to-[#B89042]/90"
      />
      <span className="text-[10.5px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#856224] font-semibold font-sans whitespace-nowrap">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-[1px] w-5 sm:w-12 shrink-0 bg-gradient-to-l from-transparent to-[#B89042]/90"
      />
    </div>
  );
}

export function CornerFlourish({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const getTransform = () => {
    switch (position) {
      case "top-left":
        return "top-3.5 left-3.5";
      case "top-right":
        return "top-3.5 right-3.5 scale-x-[-1]";
      case "bottom-left":
        return "bottom-3.5 left-3.5 scale-y-[-1]";
      case "bottom-right":
        return "bottom-3.5 right-3.5 scale-[-1]";
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`absolute ${getTransform()} pointer-events-none opacity-80 text-[#B89042]`}
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 56 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      >
        {/* Outer fine filigree corner */}
        <path d="M3 46 V14 C3 7.5 7.5 3 14 3 H46" strokeOpacity="0.78" />
        {/* Inner inset hairline */}
        <path d="M9 36 V16 C9 12 12 9 16 9 H36" strokeOpacity="0.52" />
        {/* Corner botanical petal flourish */}
        <path
          d="M11 11 C15 9 19 10 21 13 C18 16 14 16 11 11 Z"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="none"
        />
        <path
          d="M11 11 C9 15 10 19 13 21 C16 18 16 14 11 11 Z"
          fill="currentColor"
          fillOpacity="0.24"
          stroke="none"
        />
        <circle cx="9.5" cy="9.5" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}

/**
 * Hand-crafted painterly botanical floral corner spray (white garden roses,
 * eucalyptus foliage, jasmine buds, and champagne-gold filaments) for framing
 * hero and ceremonial sections without competing with typography.
 */
export function BotanicalCornerSpray({
  position,
  className = "",
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const placement = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 scale-x-[-1]",
    "bottom-left": "bottom-0 left-0 scale-y-[-1]",
    "bottom-right": "bottom-0 right-0 scale-[-1]",
  }[position];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${placement} ${className}`}
    >
      <svg
        viewBox="0 0 280 280"
        className="w-full h-full overflow-visible"
        fill="none"
      >
        <defs>
          <radialGradient id={`roseCenter-${position}`} cx="45%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="55%" stopColor="#F5EBDC" />
            <stop offset="100%" stopColor="#DEC8A4" />
          </radialGradient>
          <linearGradient id={`sageLeaf-${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9AB5A4" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#5D7D6B" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id={`goldStem-${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DFC686" />
            <stop offset="100%" stopColor="#A6823F" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Sweeping gilded botanical branches */}
        <path
          d="M-6 20 C68 28 134 52 214 38"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M22 -6 C30 72 52 142 36 218"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M12 14 C62 66 106 108 148 138"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="0.9"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />

        {/* Soft Eucalyptus Leaves along upper horizontal arc */}
        <g fill={`url(#sageLeaf-${position})`}>
          <ellipse cx="108" cy="34" rx="20" ry="9" transform="rotate(-14 108 34)" />
          <ellipse cx="148" cy="48" rx="18" ry="8" transform="rotate(18 148 48)" />
          <ellipse cx="182" cy="34" rx="15" ry="6.5" transform="rotate(-22 182 34)" />
          <ellipse cx="212" cy="44" rx="11" ry="4.5" transform="rotate(10 212 44)" />

          {/* Vertical cascade eucalyptus leaves */}
          <ellipse cx="36" cy="112" rx="9" ry="20" transform="rotate(-18 36 112)" />
          <ellipse cx="52" cy="152" rx="8" ry="18" transform="rotate(20 52 152)" />
          <ellipse cx="34" cy="186" rx="6.5" ry="15" transform="rotate(-16 34 186)" />
          <ellipse cx="46" cy="214" rx="4.5" ry="11" transform="rotate(14 46 214)" />

          {/* Diagonal inner foliage */}
          <ellipse cx="98" cy="96" rx="16" ry="7" transform="rotate(42 98 96)" />
          <ellipse cx="128" cy="122" rx="13" ry="5.5" transform="rotate(36 128 122)" />
        </g>

        {/* Fine gold leaf accents */}
        <g stroke="#C5A059" strokeWidth="0.8" strokeOpacity="0.55" fill="#E5CD8B" fillOpacity="0.22">
          <ellipse cx="128" cy="20" rx="12" ry="4.5" transform="rotate(-28 128 20)" />
          <ellipse cx="20" cy="134" rx="4.5" ry="12" transform="rotate(-26 20 134)" />
          <ellipse cx="80" cy="76" rx="10" ry="4" transform="rotate(48 80 76)" />
        </g>

        {/* Primary Ivory Garden Rose Blossom */}
        <g transform="translate(48 48)">
          {/* Outer petals */}
          <circle cx="-14" cy="-8" r="20" fill={`url(#roseCenter-${position})`} stroke="#D8C29E" strokeWidth="0.7" />
          <circle cx="14" cy="-10" r="19" fill={`url(#roseCenter-${position})`} stroke="#D8C29E" strokeWidth="0.7" />
          <circle cx="15" cy="12" r="19" fill={`url(#roseCenter-${position})`} stroke="#D8C29E" strokeWidth="0.7" />
          <circle cx="-12" cy="14" r="20" fill={`url(#roseCenter-${position})`} stroke="#D8C29E" strokeWidth="0.7" />
          {/* Inner layered petals */}
          <circle cx="0" cy="-2" r="16" fill="#FFFDF8" stroke="#E2CFAF" strokeWidth="0.7" />
          <path
            d="M-9 2 C-10 -8 4 -12 9 -3 C13 4 4 12 -4 9 C-9 7 -8 -2 -2 -4 C2 -5 5 -1 2 2"
            stroke="#C5A059"
            strokeWidth="0.9"
            strokeOpacity="0.65"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="3" fill="#DFC37E" fillOpacity="0.55" />
        </g>

        {/* Secondary Champagne Rosebud */}
        <g transform="translate(106 62) rotate(22)">
          <ellipse cx="0" cy="0" rx="12" ry="15" fill={`url(#roseCenter-${position})`} stroke="#D8C29E" strokeWidth="0.7" />
          <path
            d="M-6 -2 C-2 -9 6 -7 5 1 C4 6 -2 7 -4 3"
            stroke="#C5A059"
            strokeWidth="0.8"
            strokeOpacity="0.6"
            fill="none"
          />
        </g>

        {/* Delicate Jasmine Buds */}
        <g fill="#FFFDF8" stroke="#D8C29E" strokeWidth="0.7">
          <ellipse cx="64" cy="108" rx="9" ry="12" transform="rotate(-18 64 108)" />
          <circle cx="164" cy="40" r="5" />
          <circle cx="40" cy="168" r="5" />
          <circle cx="146" cy="136" r="4.2" fill="#F5E3B3" stroke="#C5A059" />
        </g>
      </svg>
    </div>
  );
}

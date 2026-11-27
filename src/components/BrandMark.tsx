import React from 'react';
import { LOGOTYPE_VIEWBOX, LOGOTYPE_LETTERS_PATH, LOGOTYPE_ORANGE_BAR_PATH } from './brandmark-paths';
import { company } from '../data/company';

export const MultiSerwisEmblem: React.FC<{ className?: string; stroke?: string }> = ({
  className = 'w-full h-full',
  stroke = '#ffffff',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 215.25 213"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      transform="matrix(0.746388, 0.0387904, -0.0387904, 0.746388, 22.667593, -4.308565)"
      fill="none"
      strokeLinejoin="miter"
      d="M 23.70514 61.062752 C 88.201608 1.617793 152.695967 1.646833 217.198386 61.144111"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(0.572096, 0.480943, -0.480943, 0.572096, 39.832766, 27.664762)"
      fill="none"
      strokeLinejoin="miter"
      d="M 16.498401 16.499856 L 262.297368 16.498863"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(-0.747097, -0.0211284, 0.0211284, -0.747097, 195.863611, 216.068173)"
      fill="none"
      strokeLinejoin="miter"
      d="M 23.693011 64.961328 C 89.360518 0.319538 155.026848 0.34474 220.697519 65.047236"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(0.572399, 0.480583, -0.480583, 0.572399, 15.864842, 58.787771)"
      fill="none"
      strokeLinejoin="miter"
      d="M 16.497529 16.498899 L 174.894069 16.502823"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(0.578067, -0.47375, 0.47375, 0.578067, 141.691865, 104.468184)"
      fill="none"
      strokeLinejoin="miter"
      d="M 16.501648 16.49805 L 81.315506 16.502295"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(-0.0335867, -0.746641, 0.746641, -0.0335867, 2.676521, 156.398469)"
      fill="none"
      strokeLinejoin="miter"
      d="M 21.302331 22.130225 C 50.148174 14.617523 78.990668 14.622718 107.829577 22.151032"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(-0.0224359, 0.747059, -0.747059, -0.0224359, 215.48332, 59.708109)"
      fill="none"
      strokeLinejoin="miter"
      d="M 21.352238 22.081857 C 49.704086 14.631591 78.055025 14.637675 106.410437 22.105175"
      stroke={stroke}
      strokeWidth="32"
    />
    <path
      strokeLinecap="round"
      transform="matrix(0.549434, -0.506678, 0.506678, 0.549434, 91.588072, 151.143562)"
      fill="none"
      strokeLinejoin="miter"
      d="M 16.502923 16.50019 L 31.212682 16.500169"
      stroke={stroke}
      strokeWidth="32"
    />
  </svg>
);

interface BrandMarkProps {
  className?: string;
  subtitle?: string;
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  subtitle,
  variant = 'dark',
  showSubtitle = true,
}) => {
  const isDark = variant === 'dark';
  const basePath = company.links.basePath ?? '';

  return (
    <div className={`flex items-center gap-3 sm:gap-3.5 group shrink-0 ${className}`}>
      {/* 3D Sygnet Emblem */}
      <div className="relative shrink-0 flex items-center justify-center">
        <picture className="shrink-0 flex items-center justify-center">
          <source srcSet={`${basePath}/images/logo-sygnet-3d.webp`} type="image/webp" />
          <img
            src={`${basePath}/images/logo-sygnet-3d.png`}
            alt="Multiserwis logo"
            width={48}
            height={48}
            className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 object-contain drop-shadow-md transform group-hover:scale-105 transition-transform duration-300"
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>

      {/* Logotype MULTISERWIS & Claim */}
      <div className="flex flex-col justify-center select-none">
        {/* MULTISERWIS Vector Wordmark */}
        <div className="h-5 sm:h-5.5 md:h-6 w-auto flex items-center">
          <svg
            viewBox={LOGOTYPE_VIEWBOX}
            className={`h-full w-auto max-w-[190px] sm:max-w-[230px] md:max-w-[260px] ${
              isDark ? 'text-white' : 'text-[#012451]'
            }`}
            fill="none"
            aria-label="MULTISERWIS"
            role="img"
          >
            <path d={LOGOTYPE_LETTERS_PATH} fill="currentColor" fillRule="evenodd" />
            <path d={LOGOTYPE_ORANGE_BAR_PATH} fill="#f36212" fillRule="evenodd" />
          </svg>
        </div>

        {/* Claim / Subtitle */}
        {showSubtitle && (
          <div className="flex items-center gap-1 sm:gap-1.5 mt-1 leading-none">
            {subtitle ? (
              <span
                className={`text-[8px] sm:text-[9.5px] font-bold tracking-[0.16em] uppercase leading-none font-sans ${
                  isDark ? 'text-slate-300 group-hover:text-slate-200 transition-colors' : 'text-[#012451]'
                }`}
              >
                {subtitle}
              </span>
            ) : (
              <>
                <span
                  className={`text-[7px] sm:text-[8.5px] md:text-[9px] font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-none whitespace-nowrap font-sans ${
                    isDark ? 'text-slate-300 group-hover:text-slate-200 transition-colors' : 'text-[#012451]'
                  }`}
                >
                  KONSTRUKCJE STALOWE
                </span>
                <span className="text-[#f36212] font-black text-[7.5px] sm:text-[9px] leading-none px-0.5 select-none">
                  |
                </span>
                <span
                  className={`text-[7px] sm:text-[8.5px] md:text-[9px] font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-none whitespace-nowrap font-sans ${
                    isDark ? 'text-slate-300 group-hover:text-slate-200 transition-colors' : 'text-[#012451]'
                  }`}
                >
                  SERWIS I KONSERWACJA UTB
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

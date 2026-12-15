import React from "react";
import { SALAO_CONFIG } from "@/config/salao";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function LogoMaisonLumiere({ variant = "dark", compact = false }: LogoProps) {
  const primaryColor = variant === "light" ? "text-[#FAF7F2]" : "text-[#2A2420]";
  const secondaryColor = variant === "light" ? "text-[#E6D7C1]" : "text-[#8A7763]";
  const accentStroke = variant === "light" ? "#D6BC92" : "#B59461";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="41.5"
          height="41.5"
          rx="20.75"
          stroke={accentStroke}
          strokeWidth="1"
        />
        <path
          d="M12.5 29V15.5L19.5 24.5L26.5 15.5V29"
          stroke={accentStroke}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29.5 15.5V29H34.5"
          stroke={accentStroke}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.18em] uppercase ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          } font-medium ${primaryColor}`}
        >
          {SALAO_CONFIG.marca.nome}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] tracking-[0.26em] uppercase ${secondaryColor}`}
          >
            {SALAO_CONFIG.marca.subtitulo}
          </span>
        )}
      </div>
    </div>
  );
}

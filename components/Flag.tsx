import { useId } from "react";
import type { Locale } from "@/content/types";

/** Banderas redondas para el selector de idioma (inglés = Reino Unido, español = España). */
export default function Flag({ code, className = "" }: { code: Locale; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span aria-hidden className={`inline-block overflow-hidden rounded-full ${className}`}>
      {code === "en" ? (
        <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <clipPath id={`s${id}`}>
            <path d="M0,0 v30 h60 v-30 z" />
          </clipPath>
          <clipPath id={`t${id}`}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <g clipPath={`url(#s${id})`}>
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#t${id})`} stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 750 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="750" height="500" fill="#c60b1e" />
          <rect width="750" height="250" y="125" fill="#ffc400" />
        </svg>
      )}
    </span>
  );
}

import type { ReactNode } from "react";

/**
 * Marco de imagen con la animación de entrada (cortina + la imagen se asienta).
 * Tiene que estar dentro de un <Reveal>. `parallax` solo para imágenes reales (en escritorio).
 */
export default function Media({
  children,
  className = "",
  parallax = false,
  delay,
}: {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`reveal-media relative overflow-hidden ${className}`}
      style={delay !== undefined ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      <div className="media-zoom absolute inset-0 rounded-[inherit]">
        {parallax ? (
          <div data-parallax="0.06" className="absolute inset-x-0 -inset-y-[8%]">
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

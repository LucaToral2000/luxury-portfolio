import type { Viewport } from "next";
import { Instrument_Serif } from "next/font/google";

// Solo se carga en /launch: la web principal no descarga esta fuente.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#f2eee7",
  colorScheme: "light",
};

/** MOTLLE: identidad propia (bone/ink, Instrument Serif + Geist), sin los efectos de la web principal. */
export default function MotlleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-site="motlle" className={`${instrument.variable} min-h-screen bg-bone text-ink`}>
      {children}
    </div>
  );
}

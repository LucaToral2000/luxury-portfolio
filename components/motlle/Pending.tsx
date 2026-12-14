/** Aviso de dato pendiente. Solo se ve en local (npm run dev); en producción no pinta nada. */
export default function Pending({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p className={`m-label border border-dashed border-copper px-3 py-2 text-copper ${className}`}>{children}</p>
  );
}

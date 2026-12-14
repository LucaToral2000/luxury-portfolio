/** Hueco provisional para imágenes que aún no están decididas. Sustituir por <Image> cuando haya material. */
export default function ImagePlaceholder({ hint, className = "" }: { hint?: string; className?: string }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1 rounded-[inherit] border border-dashed border-white/20 bg-white/[0.02] p-4 text-center ${className}`}
    >
      <span className="text-xs text-neutral-500">Image to be defined</span>
      {hint && <span className="text-sm text-neutral-300">{hint}</span>}
    </div>
  );
}

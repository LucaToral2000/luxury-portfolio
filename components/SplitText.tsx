import { Fragment, type ElementType } from "react";

/**
 * Divide un texto en palabras enmascaradas para que suban una a una cuando su <Reveal> entra en pantalla.
 * Server component: no añade JS. El texto completo va en un span sr-only para lectores de pantalla (aria-label no
 * está permitido en un span sin rol; auditoría 15-12-2026).
 */
export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  step = 55,
  id,
}: {
  text: string;
  id?: string;
  as?: ElementType;
  className?: string;
  step?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span aria-hidden className="split-word" style={{ "--d": `${i * step}ms` } as React.CSSProperties}>
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

import type { ReactNode } from "react";

export type ImagingDisplayProps = {
  src: string;
  alt: string;
  title: string;
  designation?: string;
  caption?: ReactNode;
  readings?: ReadonlyArray<{ label: string; value: string }>;
};

export function ImagingDisplay({ src, alt, title, designation, caption, readings }: ImagingDisplayProps) {
  return <figure className="lcars-classic-imaging">
    <div className="lcars-classic-imaging-field">
      <img src={src} alt={alt} decoding="async" />
      <span className="lcars-classic-viewfinder" aria-hidden="true" />
      <div className="lcars-classic-imaging-heading">
        {designation && <span>{designation}</span>}
        <strong>{title}</strong>
      </div>
      {caption && <div className="lcars-classic-imaging-caption">{caption}</div>}
    </div>
    {readings?.length ? <figcaption><dl>
      {readings.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl></figcaption> : null}
  </figure>;
}

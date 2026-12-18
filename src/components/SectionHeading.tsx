interface SectionHeadingProps {
  id: string;
  num: string;
  label: string;
  note?: string;
}

export function SectionHeading({ id, num, label, note }: SectionHeadingProps) {
  return (
    <div className="mb-6 grid grid-cols-[2rem_1fr] items-baseline gap-x-2 gap-y-1 border-t border-line pt-4">
      <span aria-hidden="true" className="font-mono text-xs tabular-nums text-muted">
        {num}
      </span>
      <h2 id={id} className="font-mono text-sm tracking-wide text-parchment">
        {label}
      </h2>
      {note && <p className="col-start-2 max-w-2xl text-sm">{note}</p>}
    </div>
  );
}

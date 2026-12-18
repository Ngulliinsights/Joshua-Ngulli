interface MarkProps {
  className?: string;
}

const stem = "fill-current";

export function NiMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 147 100" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M0 0h100v100H0zM13 13v74h74V13z" />
      <path d="M13 13h7.8L87 79.2V87h-7.8L13 20.8z" />
      <rect x="111" width="36" height="32" rx="6.5" className="fill-accent" />
      <rect x="126.9" y="32" width="4.2" height="13" className={stem} />
      <rect x="114.25" y="48.25" width="29.5" height="27.5" rx="3.5" fill="none" stroke="currentColor" strokeWidth="6.5" />
      <rect x="126.9" y="79" width="4.2" height="11" className={stem} />
      <rect x="111" y="90" width="36" height="10" rx="5" />
    </svg>
  );
}

export function NiChainMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 145 100" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M0 0h100v100H0zM13 13v74h74V13z" />
      <path d="M13 13h7.8L87 79.2V87h-7.8L13 20.8z" />
      <rect x="111" width="34" height="26" rx="6" className="fill-accent" />
      <rect x="125.9" y="26" width="4.2" height="12" className={stem} />
      <rect x="114" y="41" width="28" height="19" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="125.9" y="63" width="4.2" height="11" className={stem} />
      <rect x="114" y="77" width="28" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
    </svg>
  );
}

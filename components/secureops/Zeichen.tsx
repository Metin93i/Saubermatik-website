/** Das SecureOps-Schild als Vektorgrafik, nachgezeichnet nach `public/images/secureops-schild-icon.png`. */
export function SecureOpsZeichen({ className }: { className?: string }) {
  return (
    <svg viewBox="4 4 124 146" aria-hidden className={className}>
      <path d="M65.5 4 4 23v53c0 32 26 61 61.5 73z" fill="#0b5fa5" />
      <path d="M65.5 4 127 23v53c0 32-26 61-61.5 73z" fill="#1076c9" />
      <path d="m33.5 76.5 22.5 23L101 46" fill="none" stroke="#fff" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="111.6" cy="22.6" r="15.5" fill="#ff7820" />
      <circle cx="111.6" cy="22.6" r="6" fill="#fff" />
    </svg>
  );
}

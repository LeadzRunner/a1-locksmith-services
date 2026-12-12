// A1 Locksmith Services logo (new, 2026-12-11): navy shield with red rim and
// white keyhole, red "A1", navy wordmark. Red, white and blue per the owner.
// invert = white version for dark backgrounds (footer).
type Props = { className?: string; title?: string; invert?: boolean };

const NAVY = "#10264d";
const RED = "#c8102e";

export function Logo({ className = "", title = "A1 Locksmith Services", invert = false }: Props) {
  const word = invert ? "#ffffff" : NAVY;
  const a1 = invert ? "#ff9aa3" : RED;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 292 80" role="img" aria-label={title} className={className}>
      <path d="M32 3 59 12.5V38c0 19-12 31.5-27 39C17 69.5 5 57 5 38V12.5Z" fill={invert ? "#ffffff" : NAVY} />
      <path d="M32 9.5 53.5 17V38c0 15.5-9.5 26-21.5 32.5C20 64 10.5 53.5 10.5 38V17Z" fill="none" stroke={RED} strokeWidth="3" />
      <circle cx="32" cy="33" r="7.5" fill={invert ? NAVY : "#ffffff"} />
      <path d="M28.6 37h6.8l2.4 17.5H26.2Z" fill={invert ? NAVY : "#ffffff"} />
      <text x="68" y="54" fill={a1} fontFamily="Montserrat, Arial, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-1">
        A1
      </text>
      <text x="128" y="37" fill={word} fontFamily="Montserrat, Arial, sans-serif" fontWeight="800" fontSize="24" letterSpacing="0.5">
        LOCKSMITH
      </text>
      <text x="129" y="60" fill={word} fontFamily="Montserrat, Arial, sans-serif" fontWeight="600" fontSize="15" letterSpacing="5.2">
        SERVICES
      </text>
    </svg>
  );
}

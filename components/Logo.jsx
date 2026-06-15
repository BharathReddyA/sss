export default function Logo({ className = "mark" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="5"
        y="3"
        width="30"
        height="34"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line x1="5" y1="11" x2="35" y2="11" stroke="#d97706" strokeWidth="2" />
      <line x1="5" y1="17" x2="35" y2="17" stroke="currentColor" strokeWidth="2" opacity="0.55" />
      <line x1="5" y1="23" x2="35" y2="23" stroke="#d97706" strokeWidth="2" />
      <line x1="5" y1="29" x2="35" y2="29" stroke="currentColor" strokeWidth="2" opacity="0.55" />
      <line x1="20" y1="37" x2="20" y2="40" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

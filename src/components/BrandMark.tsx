export default function BrandMark({
  size = 28,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="13" cy="13" r="9" fill="#00AEEF" opacity="0.85" />
      <circle cx="19" cy="13" r="9" fill="#EC008C" opacity="0.85" />
      <circle cx="16" cy="20" r="9" fill="#FFD400" opacity="0.85" />
      <rect x="2.5" y="2.5" width="27" height="27" rx="6" stroke="#111111" strokeWidth="1.5" />
    </svg>
  );
}

export function SunriseIllustration() {
  return (
    <svg
      viewBox="0 0 400 180"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
    >
      <circle cx={285} cy={58} r={48} fill="var(--bondia-color-sunlight)" />
      <path
        d="M0 140 Q100 10 235 126 T400 85 V180 H0 Z"
        fill="var(--mantine-color-sage-4)"
      />
      <path
        d="M0 160 Q180 40 400 145 V180 H0 Z"
        fill="var(--mantine-color-sage-6)"
      />
      <path
        d="M0 180 Q180 100 400 165 V180 Z"
        fill="var(--mantine-color-sage-7)"
      />
    </svg>
  );
}

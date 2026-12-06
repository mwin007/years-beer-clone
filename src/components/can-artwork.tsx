interface CanArtworkProps {
  name: string;
  styleLabel: string;
  accentHex: string;
  calories: number | null;
  className?: string;
}

export function CanArtwork({
  name,
  styleLabel,
  accentHex,
  calories,
  className = "h-56 w-auto",
}: CanArtworkProps) {
  return (
    <svg
      viewBox="0 0 160 280"
      className={className}
      role="img"
      aria-label={`${name} can`}
    >
      <rect x="26" y="10" width="108" height="14" rx="5" fill="#d4d8dd" />
      <rect x="22" y="22" width="116" height="8" rx="3" fill="#b7bec7" />
      <rect x="18" y="28" width="124" height="232" rx="14" fill={accentHex} />
      <rect x="18" y="72" width="124" height="136" fill="#faf7f0" />
      <rect x="18" y="72" width="124" height="6" fill="#112236" />
      <rect x="18" y="202" width="124" height="6" fill="#112236" />
      <text
        x="80"
        y="112"
        textAnchor="middle"
        fill="#112236"
        fontSize="24"
        fontWeight="900"
        letterSpacing="3"
      >
        YEARS
      </text>
      <text
        x="80"
        y="138"
        textAnchor="middle"
        fill={accentHex}
        fontSize="11"
        fontWeight="700"
      >
        {name.toUpperCase()}
      </text>
      <text
        x="80"
        y="158"
        textAnchor="middle"
        fill="#526071"
        fontSize="8.5"
        fontWeight="600"
      >
        {styleLabel}
      </text>
      <text
        x="80"
        y="186"
        textAnchor="middle"
        fill="#112236"
        fontSize="9"
        fontWeight="700"
      >
        {calories ? `< 0.5% ABV · ${calories} CAL` : "MIDWEST CRAFT"}
      </text>
      <rect x="28" y="260" width="104" height="10" rx="4" fill="#c5cbd3" />
    </svg>
  );
}

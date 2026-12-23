/* The MS monogram: an angular M and a round S, locked together and leaning
   10 degrees. Both letters are drawn as strokes, so the weight stays even at
   any size, and the S carries the action colour. Decorative by default; pass
   a label when the mark stands alone without the name beside it. */
type MonogramProps = {
  height?: number;
  label?: string;
  className?: string;
};

export function Monogram({ height = 24, label, className }: MonogramProps) {
  return (
    <svg
      className={className ? `monogram ${className}` : "monogram"}
      viewBox="-2 -7 100 110"
      style={{ height }}
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <g transform="translate(0,100) skewX(-10) translate(0,-100)">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinejoin="miter"
          strokeMiterlimit="2.2"
          d="M 7,100 L 7,0 L 23,62 L 39,0 L 39,100"
        />
        <path
          fill="none"
          stroke="var(--signal)"
          strokeWidth="12"
          d="M 76,26 A 15,15 0 0 0 46,26 L 76,74 A 15,15 0 0 1 46,74"
        />
      </g>
    </svg>
  );
}

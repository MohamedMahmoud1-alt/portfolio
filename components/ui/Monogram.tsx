/* The MS monogram: a solid ink slab with the M and S carved out of it as
   negative space, the S showing the action colour through its own hole. The
   slab is the frame, the letters are what is missing from it, and the weight
   holds from 24px to a splash. Both letters are cut by one mask, so the mark
   is one shape, not two letters set beside each other. Pass a distinct `id`
   wherever the mark appears more than once on a page: an SVG mask is
   referenced by id, and two instances sharing one id will borrow each other's
   mask, which breaks the moment one of them is hidden. Decorative by default;
   pass a label when the mark stands alone without the name beside it. */

type MonogramProps = {
  height?: number;
  label?: string;
  className?: string;
  id?: string;
};

/* Shear about the baseline so the letters lean like the type around them
   without dragging the frame with them. */
const SHEAR =
  "translate(-4,0) translate(0,103) skewX(-12) translate(0,-103) translate(80,70) scale(0.78) translate(-80,-70)";

const M_PATH = "M22,112 V28 L45,80 L68,28 V112";
const S_PATH =
  "M76,26 C76,14 60,10 46,10 C30,10 22,18 22,28 C22,40 34,44 50,48 C66,52 78,56 78,68 C78,80 66,88 48,88 C32,88 22,82 22,74";

export function Monogram({ height = 24, label, className, id = "ms" }: MonogramProps) {
  const maskId = `${id}-knockout`;

  return (
    <svg
      className={className ? `monogram ${className}` : "monogram"}
      viewBox="0 0 160 140"
      style={{ height }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="160"
          height="140"
        >
          <rect width="160" height="140" fill="#fff" />
          <g transform={SHEAR}>
            <path
              d={M_PATH}
              fill="none"
              stroke="#000"
              strokeWidth="15"
              strokeLinejoin="miter"
              strokeMiterlimit="2.2"
            />
            <g transform="translate(60.3,15.2) scale(1.077)">
              <path d={S_PATH} fill="none" stroke="#000" strokeWidth="13.93" />
            </g>
          </g>
        </mask>
      </defs>

      {/* The S sits behind the slab, so it reads only through the hole cut for it. */}
      <g transform={SHEAR}>
        <g transform="translate(60.3,15.2) scale(1.077)">
          <path d={S_PATH} fill="none" stroke="var(--signal)" strokeWidth="13.93" />
        </g>
      </g>

      <rect
        x="4"
        y="4"
        width="152"
        height="132"
        rx="18"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

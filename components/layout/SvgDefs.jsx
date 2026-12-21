export default function SvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="pointer-events-none absolute">
      <defs>
        <clipPath id="hero-panel-curve" clipPathUnits="objectBoundingBox">
          <path d="M .425 0 H1 V1 H.575 C.575 .62 .535 .25 .425 0 Z" />
        </clipPath>

        {/* جدید: مکمل دقیق منحنی پنل، نسبت به باکس عکس (۶۰٪ عرض سکشن) */}
        <clipPath id="hero-image-curve" clipPathUnits="objectBoundingBox">
          <path d="M0 0 H.7083 C.8917 .25 .9583 .62 .9583 1 H0 Z" />
        </clipPath>

        <clipPath id="hero-outer-curve" clipPathUnits="objectBoundingBox">
          <path d="M0 0 H.88 C.95 0 1 .15 1 .36 V.69 C1 .89 .965 1 .895 1 C.79 1 .65 .925 .51 .925 C.33 .925 .20 1 .085 1 C.025 1 0 .975 0 .91 Z" />
        </clipPath>
        <clipPath id="mobile-hero-edge" clipPathUnits="objectBoundingBox">
          <path d="M0 0 H1 V0.88 C0.78 0.99 0.56 1.015 0.30 0.94 C0.17 0.902 0.08 0.86 0 0.84 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
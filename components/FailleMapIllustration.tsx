import type { MapPosition } from "@/lib/types";
import { mapPositionToSvgPoint } from "@/lib/map-coordinates";

type MapVariant = "full" | "minimap";

type FailleMapIllustrationProps = {
  position?: MapPosition;
  variant: MapVariant;
};

export default function FailleMapIllustration({
  position,
  variant,
}: FailleMapIllustrationProps) {
  const marker = position ? mapPositionToSvgPoint(position) : null;
  const idPrefix = `faille-${variant}`;
  const title =
    variant === "full"
      ? "Carte vectorielle détaillée de toute la Faille"
      : "Mini-carte schématique de la Faille";
  const description =
    "Carte conceptuelle vue du dessus avec deux bases, trois voies, des zones boisées et une rivière. Cette illustration ne reproduit pas la géographie réelle de Summoner’s Rift.";

  return (
    <svg
      className="block h-auto w-full rounded-2xl border border-slate-700/60"
      viewBox="0 0 640 640"
      role="img"
      aria-labelledby={`${idPrefix}-title ${idPrefix}-description`}
    >
      <title id={`${idPrefix}-title`}>{title}</title>
      <desc id={`${idPrefix}-description`}>{description}</desc>
      <defs>
        <linearGradient id={`${idPrefix}-terrain`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#284936" />
          <stop offset="52%" stopColor="#406348" />
          <stop offset="100%" stopColor="#294b37" />
        </linearGradient>
        <pattern
          id={`${idPrefix}-trees`}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="7" cy="8" r="5" fill="#1b392d" opacity=".8" />
          <circle cx="21" cy="20" r="6" fill="#254432" opacity=".8" />
        </pattern>
        <filter id={`${idPrefix}-marker-shadow`} x="-100%" y="-100%" width="300%" height="300%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0b1720" floodOpacity=".65" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="28" fill="#162b26" />
      <rect
        x="24"
        y="24"
        width="592"
        height="592"
        rx="26"
        fill={`url(#${idPrefix}-terrain)`}
        stroke="#789071"
        strokeWidth="2"
      />

      {variant === "full" ? (
        <>
          <path
            d="M37 67 144 36l78 27 35 71-52 45-89-6-44 66-31-45zM37 282l64-45 67 27 22 85-65 41-74-21zM50 477l85-44 74 34 31 97-76 39-108-28zM346 38l94 10 43 66-42 61-89-28-28-61zM480 246l95-25 43 75-47 73-98-28-38-54zM448 437l85-50 67 26 6 144-94 42-87-50z"
            fill={`url(#${idPrefix}-trees)`}
            stroke="#203b2e"
            strokeWidth="5"
          />
          <path
            d="M37 183C139 139 256 97 600 65"
            fill="none"
            stroke="#172c2a"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M37 183C139 139 256 97 600 65"
            fill="none"
            stroke="#b09a68"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M64 576C185 541 327 517 600 473"
            fill="none"
            stroke="#172c2a"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M64 576C185 541 327 517 600 473"
            fill="none"
            stroke="#b09a68"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M69 573C206 463 379 285 576 69"
            fill="none"
            stroke="#172c2a"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M69 573C206 463 379 285 576 69"
            fill="none"
            stroke="#c3a86d"
            strokeWidth="21"
            strokeLinecap="round"
          />
          <path
            d="M44 434C129 390 163 328 235 311c66-16 82-81 144-102 52-18 83-70 130-138"
            fill="none"
            stroke="#4aa5a0"
            strokeWidth="48"
            strokeLinecap="round"
            opacity=".88"
          />
          <path
            d="M44 434C129 390 163 328 235 311c66-16 82-81 144-102 52-18 83-70 130-138"
            fill="none"
            stroke="#77c2b5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="3 14"
            opacity=".75"
          />
          <g fill="#e1c98b" stroke="#483f2e" strokeWidth="4">
            <circle cx="170" cy="145" r="11" />
            <circle cx="327" cy="115" r="11" />
            <circle cx="480" cy="88" r="11" />
            <circle cx="187" cy="545" r="11" />
            <circle cx="366" cy="511" r="11" />
            <circle cx="500" cy="489" r="11" />
            <circle cx="171" cy="466" r="11" />
            <circle cx="318" cy="340" r="11" />
            <circle cx="464" cy="195" r="11" />
          </g>
          <g fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1.5">
            <text x="284" y="58" fill="#e8d6a5">VOIE DU HAUT</text>
            <text x="275" y="603" fill="#e8d6a5">VOIE DU BAS</text>
            <text x="341" y="288" fill="#edf1df" transform="rotate(-47 341 288)">VOIE DU MILIEU</text>
            <text x="126" y="350" fill="#d2e8de" transform="rotate(-25 126 350)">RIVIÈRE</text>
          </g>
          <g>
            <circle cx="76" cy="568" r="36" fill="#245b82" stroke="#9bd1e7" strokeWidth="4" />
            <path d="M55 568h42M76 547v42" stroke="#c6ecf5" strokeWidth="5" strokeLinecap="round" />
            <circle cx="568" cy="72" r="36" fill="#843d4b" stroke="#e8a9a2" strokeWidth="4" />
            <path d="M547 72h42M568 51v42" stroke="#f4d0c5" strokeWidth="5" strokeLinecap="round" />
          </g>
        </>
      ) : (
        <>
          <path
            d="M48 125 142 44 227 57 312 128 365 195 443 274 594 343 586 491 514 584 426 532 355 475 279 413 206 345 133 274 59 213z"
            fill="#335642"
            opacity=".9"
          />
          <path
            d="M74 182 579 83M66 565 578 455M82 568 574 77"
            fill="none"
            stroke="#c1a96e"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M54 437C157 395 167 327 248 313s88-74 145-97 83-73 123-135"
            fill="none"
            stroke="#3b9c9b"
            strokeWidth="46"
            strokeLinecap="round"
          />
          <path d="M70 574h45v-45M570 66h-45v45" fill="none" stroke="#9cc5a0" strokeWidth="5" />
          <g fill="#d8c28c" stroke="#514631" strokeWidth="4">
            <circle cx="220" cy="153" r="9" />
            <circle cx="389" cy="120" r="9" />
            <circle cx="218" cy="530" r="9" />
            <circle cx="410" cy="486" r="9" />
          </g>
          <g fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1">
            <text x="260" y="67" fill="#f3e5b9">HAUT</text>
            <text x="275" y="595" fill="#f3e5b9">BAS</text>
            <text x="299" y="318" fill="#f4f2dc">MILIEU</text>
          </g>
          <circle cx="76" cy="568" r="31" fill="#245b82" stroke="#9bd1e7" strokeWidth="4" />
          <circle cx="568" cy="72" r="31" fill="#843d4b" stroke="#e8a9a2" strokeWidth="4" />
        </>
      )}

      {marker && (
        <g filter={`url(#${idPrefix}-marker-shadow)`}>
          <circle
            cx={marker.x}
            cy={marker.y}
            r="18"
            fill="#f6ad35"
            stroke="#fff4d0"
            strokeWidth="5"
          />
          <path
            d={`M${marker.x - 7} ${marker.y}h14M${marker.x} ${marker.y - 7}v14`}
            stroke="#382714"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

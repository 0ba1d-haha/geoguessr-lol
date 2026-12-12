import type { MapPosition } from "@/lib/types";
import { mapPositionToSvgPoint } from "@/lib/map-coordinates";

type DetailedFailleMapProps = {
  position: MapPosition;
};

const VIEWBOX_SIZE = 1_000;
const MAP_INSET = 68;

export default function DetailedFailleMap({
  position,
}: DetailedFailleMapProps) {
  const marker = mapPositionToSvgPoint(position, VIEWBOX_SIZE, MAP_INSET);

  return (
    <svg
      className="block h-auto w-full rounded-2xl border border-slate-700/60 shadow-inner"
      viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
      role="img"
      aria-labelledby="detailed-map-title detailed-map-description"
    >
      <title id="detailed-map-title">
        Grande carte vectorielle originale de FailleGuessr
      </title>
      <desc id="detailed-map-description">
        Illustration originale d’un champ de bataille de MOBA vu du dessus :
        deux bases, trois routes, une rivière sinueuse et des zones boisées. Un
        marqueur orange indique un événement fictif.
      </desc>
      <defs>
        <linearGradient id="large-map-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b6045" />
          <stop offset="48%" stopColor="#6d8153" />
          <stop offset="100%" stopColor="#344f3c" />
        </linearGradient>
        <linearGradient id="large-map-river" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#70c3bd" />
          <stop offset="100%" stopColor="#277d88" />
        </linearGradient>
        <pattern
          id="large-map-canopy"
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="9" cy="10" r="8" fill="#284633" />
          <circle cx="26" cy="25" r="7" fill="#3c6343" />
          <circle cx="29" cy="4" r="4" fill="#78915a" opacity=".75" />
        </pattern>
        <pattern
          id="large-map-stone"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M2 5 12 2l9 7-5 12-12-3z"
            fill="none"
            stroke="#b29c70"
            strokeWidth="2"
            opacity=".36"
          />
        </pattern>
        <filter
          id="large-map-marker-shadow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#071816"
            floodOpacity=".75"
          />
        </filter>
      </defs>

      <rect width="1000" height="1000" rx="38" fill="#172a27" />
      <path
        d="M93 112 205 72l145 19 96-28 116 40 122-19 142 91 45 131-30 128 43 118-63 116-133 41-96 75-148-18-117 32-119-54-130 19-93-103 15-133-34-125 50-124z"
        fill="url(#large-map-land)"
        stroke="#adad78"
        strokeWidth="12"
      />
      <path
        d="M93 112 205 72l145 19 96-28 116 40 122-19 142 91 45 131-30 128 43 118-63 116-133 41-96 75-148-18-117 32-119-54-130 19-93-103 15-133-34-125 50-124z"
        fill="url(#large-map-stone)"
        opacity=".5"
      />

      <g fill="url(#large-map-canopy)" stroke="#294333" strokeWidth="7">
        <path d="M116 176 221 123l99 28 39 85-46 93-116 8-102-62z" />
        <path d="m368 117 89-34 90 45 14 92-88 61-90-37-45-64z" />
        <path d="m623 139 110-31 99 72 3 98-92 42-91-55-39-71z" />
        <path d="m103 390 88-65 99 38 25 90-57 83-116-4-55-64z" />
        <path d="m398 329 87-47 82 43 15 83-72 66-99-31-34-64z" />
        <path d="m668 326 107-37 99 45 22 89-59 76-104-9-67-61z" />
        <path d="m113 637 105-62 94 32 41 92-46 107-106 20-91-61z" />
        <path d="m412 648 91-67 97 22 56 85-38 103-117 22-91-62z" />
        <path d="m723 598 87-69 99 40 28 95-59 89-106-11-59-62z" />
      </g>

      <g fill="#283f30" opacity=".92">
        <path d="m170 204 29-20 23 14-9 27-27 4zM275 257l25-19 22 13-7 26-28 3zM439 154l27-19 22 16-9 27-27 2zM696 199l25-18 25 13-7 28-29 5zM145 445l27-23 23 12-5 27-30 7zM471 366l29-21 25 14-8 29-31 3zM745 384l26-18 24 13-6 28-30 5zM176 697l28-20 22 15-8 29-29 1zM484 693l29-20 25 14-7 29-31 3zM805 639l26-19 24 13-7 28-30 4z" />
      </g>

      <path
        d="M87 438C164 403 210 442 274 411c70-35 95-112 177-113 77-1 110 67 183 55 65-10 97-92 162-98 59-5 82 36 133 20"
        fill="none"
        stroke="#215760"
        strokeWidth="82"
        strokeLinecap="round"
        opacity=".55"
      />
      <path
        d="M87 438C164 403 210 442 274 411c70-35 95-112 177-113 77-1 110 67 183 55 65-10 97-92 162-98 59-5 82 36 133 20"
        fill="none"
        stroke="url(#large-map-river)"
        strokeWidth="64"
        strokeLinecap="round"
      />
      <path
        d="M87 438C164 403 210 442 274 411c70-35 95-112 177-113 77-1 110 67 183 55 65-10 97-92 162-98 59-5 82 36 133 20"
        fill="none"
        stroke="#a9e3ce"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="4 20"
        opacity=".75"
      />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M151 833C159 710 118 592 174 469S308 250 423 207 674 201 849 152"
          stroke="#302f29"
          strokeWidth="48"
        />
        <path
          d="M151 833C159 710 118 592 174 469S308 250 423 207 674 201 849 152"
          stroke="#c7ad74"
          strokeWidth="33"
        />
        <path
          d="M151 833C159 710 118 592 174 469S308 250 423 207 674 201 849 152"
          stroke="#e5d19b"
          strokeWidth="3"
          strokeDasharray="3 24"
        />
        <path
          d="M151 833C284 761 399 639 519 526S714 312 849 152"
          stroke="#302f29"
          strokeWidth="48"
        />
        <path
          d="M151 833C284 761 399 639 519 526S714 312 849 152"
          stroke="#b99c68"
          strokeWidth="33"
        />
        <path
          d="M151 833C284 761 399 639 519 526S714 312 849 152"
          stroke="#e5d19b"
          strokeWidth="3"
          strokeDasharray="3 24"
        />
        <path
          d="M151 833C301 879 455 867 589 816s207-150 260-308"
          stroke="#302f29"
          strokeWidth="48"
        />
        <path
          d="M151 833C301 879 455 867 589 816s207-150 260-308"
          stroke="#c7ad74"
          strokeWidth="33"
        />
        <path
          d="M151 833C301 879 455 867 589 816s207-150 260-308"
          stroke="#e5d19b"
          strokeWidth="3"
          strokeDasharray="3 24"
        />
      </g>

      <g fill="#d8c58f" stroke="#483f30" strokeWidth="8">
        <circle cx="170" cy="690" r="17" />
        <circle cx="153" cy="520" r="17" />
        <circle cx="285" cy="290" r="17" />
        <circle cx="520" cy="195" r="17" />
        <circle cx="355" cy="658" r="17" />
        <circle cx="520" cy="520" r="17" />
        <circle cx="714" cy="315" r="17" />
        <circle cx="360" cy="862" r="17" />
        <circle cx="638" cy="790" r="17" />
        <circle cx="780" cy="650" r="17" />
      </g>

      <g fill="#d5aa62" stroke="#493a29" strokeWidth="7">
        <path d="m340 390 31-27 32 27-32 31z" />
        <path d="m621 420 34-29 34 29-34 35z" />
        <path d="m281 555 28-25 30 25-30 31z" />
        <path d="m646 600 31-27 32 27-32 31z" />
      </g>
      <g fill="#f3e5b7" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="700" letterSpacing="2">
        <text x="332" y="130">NORD</text>
        <text x="707" y="900">SUD</text>
      </g>
      <g fill="#e1efe0" fontFamily="Arial, sans-serif" fontSize="21" fontWeight="700" letterSpacing="1.5">
        <text x="423" y="247">RIVIÈRE</text>
        <text x="221" y="366" transform="rotate(-42 221 366)">ROUTE DES CRÊTES</text>
        <text x="518" y="598" transform="rotate(-45 518 598)">ROUTE CENTRALE</text>
        <text x="500" y="898">ROUTE DES MARAIS</text>
      </g>

      <g>
        <path
          d="M105 831 151 786l46 45-46 46z"
          fill="#326b86"
          stroke="#c5e1dc"
          strokeWidth="8"
        />
        <circle cx="151" cy="831" r="16" fill="#d7eff0" />
        <path
          d="M805 151 851 105l46 46-46 46z"
          fill="#874b51"
          stroke="#efd0b5"
          strokeWidth="8"
        />
        <circle cx="851" cy="151" r="16" fill="#f3e0bd" />
      </g>

      <g filter="url(#large-map-marker-shadow)">
        <circle
          cx={marker.x}
          cy={marker.y}
          r="27"
          fill="#f6ad35"
          stroke="#fff4d0"
          strokeWidth="8"
        />
        <path
          d={`M${marker.x - 11} ${marker.y}h22M${marker.x} ${marker.y - 11}v22`}
          stroke="#382714"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

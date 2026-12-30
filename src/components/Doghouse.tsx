import Mandragora from "@/components/Mandragora";

/** Medidas en los mismos píxeles del pingüino, que mide 80 × 96 y va acostado. */
const WIDTH = 128;
const HEIGHT = 128;
const ROOF = 68;
const WALL = 96;

const ROOF_ROWS = Array.from({ length: WALL - ROOF }, (_, row) => {
  const inset = 14 - Math.floor(row / 2);
  return { y: ROOF + row, x: inset, width: WIDTH - inset * 2, dark: row % 7 === 6 };
});

/** El pingüino echado en el techo de una casita roja, como guiño a Snoopy. */
export default function Doghouse({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 size-full"
      >
        <rect x="10" y={WALL} width="108" height={HEIGHT - WALL} fill="#a51f2a" />
        {[104, 112, 120].map((y) => (
          <rect key={y} x="10" y={y} width="108" height="1" fill="#5c1030" />
        ))}
        <rect x="10" y={WALL} width="108" height="3" fill="#3a0a24" />
        <path d="M50 128V110h2v-3h3v-2h4v-1h10v1h4v2h3v3h2v18z" fill="#12091c" />
        {ROOF_ROWS.map(({ y, x, width, dark }) => (
          <rect key={y} x={x} y={y} width={width} height="1" fill={dark ? "#a51f2a" : "#eb3321"} />
        ))}
        <rect x="14" y={ROOF} width="100" height="2" fill="#f5871f" />
      </svg>
      <Mandragora className="absolute top-[-5.5%] left-[18.75%] w-[62.5%] -rotate-90" />
    </div>
  );
}

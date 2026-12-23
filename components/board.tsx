"use client";
import { probabilityPips, type Tile, type Resource } from "@/lib/game";
const hex = "0,-54 46.77,-27 46.77,27 0,54 -46.77,27 -46.77,-27";
const palette: Record<Resource, [string, string]> = {
  forest: ["#6c8a69", "#456d52"],
  pasture: ["#c2d29b", "#a8bd7e"],
  fields: ["#edce7e", "#dfb35e"],
  hills: ["#d49a7c", "#be8065"],
  mountains: ["#b1bbba", "#8c9c9a"],
  desert: ["#ead9b1", "#deca9f"],
};
function Tree({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 7v8" stroke="#476043" strokeWidth="2.2" />
      <path d="M0-19-11 2h5l-9 11h30L6 2h5Z" fill="#365e47" />
      <path d="M0-19v32h15L6 2h5Z" fill="#2e533f" opacity=".55" />
      <path d="m-5-2 5-9" stroke="#8aa17c" strokeWidth="1.2" opacity=".7" />
    </g>
  );
}
function Terrain({ resource, id }: { resource: Resource; id: number }) {
  if (resource === "forest")
    return (
      <>
        {[
          [-25, -21, 0.7],
          [0, -29, 0.85],
          [26, -13, 0.75],
          [-30, 16, 0.85],
          [24, 25, 0.95],
          [-4, 34, 0.7],
        ].map(([x, y, s], i) => (
          <Tree key={i} x={x} y={y} size={s} />
        ))}
        <path d="M-32 34q15-9 22-2" fill="none" stroke="#9caf80" opacity=".5" />
      </>
    );
  if (resource === "mountains")
    return (
      <>
        <path d="m-47 20 25-47 27 47Z" fill="#7b8e8b" />
        <path d="m-17 32 28-62 38 62Z" fill="#677d7c" />
        <path d="m11-30-11 25 11-5 10 10Z" fill="#e0e5d9" />
        <path d="m-22-27-9 17 9-4 8 5Z" fill="#e3e7db" />
        <path d="m11-30 5 62h33Z" fill="#596f71" opacity=".4" />
        <path
          d="m-43 29 13-20 16 21m29 10 13-19 18 12"
          fill="none"
          stroke="#b8c6b7"
          strokeWidth="2"
        />
      </>
    );
  if (resource === "hills")
    return (
      <>
        <path d="M-50 15Q-31-40-9-9 13-44 40-1L55 40H-50Z" fill="#ae6e53" />
        <path d="M-51 27Q-23-8 6 10 30-10 54 18v30H-51Z" fill="#c48663" />
        <path
          d="M-34 0q10-13 17-9m17 8q12-17 22-10M-35 24q15-11 28-4m17 8q11-9 25-6"
          fill="none"
          stroke="#e6b18c"
          strokeWidth="2"
        />
        <g fill="#985f49">
          <path d="m-29 32 9-3 6 7h-17Zm47-24 7-2 4 6H16Z" />
        </g>
      </>
    );
  if (resource === "fields")
    return (
      <>
        <g fill="none" stroke="#bd913f" strokeWidth="1" opacity=".52">
          {[-40, -26, -12, 2, 16, 30, 44].map((x) => (
            <path key={x} d={`M${x - 23} 50q-12-40 28-95`} />
          ))}
        </g>
        {[
          [-24, -22],
          [1, -31],
          [27, -16],
          [-29, 24],
          [21, 31],
        ].map(([x, y], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
            stroke="#987231"
            strokeWidth="1.4"
            fill="#f9dfa0"
          >
            <path d="M0-10V12" />
            {[-7, -1, 5].map((k) => (
              <g key={k}>
                <path d={`M0 ${k + 3}q-9-2-6-8 6 0 6 8Z`} />
                <path d={`M0 ${k + 3}q9-2 6-8-6 0-6 8Z`} />
              </g>
            ))}
          </g>
        ))}
      </>
    );
  if (resource === "pasture")
    return (
      <>
        <path d="M-50 4q28-23 52 1 25-14 48-1v50H-50Z" fill="#a4bd78" />
        <path
          d="M-50 31Q-18 6 14 28q18-9 37-2"
          fill="none"
          stroke="#d1dca7"
          strokeWidth="2"
        />
        {[
          [-22, -22],
          [25, 19],
          [-23, 25],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-5 5v5m9-5v5" stroke="#59694a" strokeWidth="1.7" />
            <ellipse rx="9" ry="6" fill="#f3efdc" />
            <circle cx="-5" cy="-3" r="5" fill="#f3efdc" />
            <ellipse cx="9" cy="2" rx="3" ry="4" fill="#59694a" />
          </g>
        ))}
        <g stroke="#7d9855" strokeWidth="1.2">
          {[-32, -5, 30].map((x, i) => (
            <path key={x} d={`m${x} ${-5 + i * 13} -2-5m2 5 3-5`} />
          ))}
        </g>
      </>
    );
  return (
    <>
      <g fill="none" stroke="#c6ad7b" strokeWidth="1.3" opacity=".65">
        <path d="M-42-15q20-15 42 0t42 0M-45 9q20-15 42 0t42 0M-40 33q20-15 42 0t42 0" />
      </g>
      <g transform={`translate(${id % 2 ? 23 : -23} -20)`} fill="#9b9164">
        <path d="M-3 12V-8q0-5 5-5t4 5v20Z" />
        <path d="M-1 4h-7q-4 0-4-4v-7h4v7h7Zm5 0h7q4 0 4-4v-4h-4v4H4Z" />
      </g>
    </>
  );
}
export function Board({
  tiles,
  visible,
  pips,
}: {
  tiles: Tile[];
  visible: boolean;
  pips: boolean;
}) {
  const extended = tiles.length === 30;
  const minY = -105,
    height = extended ? 710 : 548;
  return (
    <svg
      className={`game-board ${extended ? "extended" : ""}`}
      viewBox={`-365 ${minY} 730 ${height}`}
      role="img"
      aria-label={`${extended ? "5–6" : "3–4"} player Catan board. Number tokens ${visible ? "revealed" : "hidden"}.`}
    >
      <defs>
        {Object.entries(palette).map(([r, colors]) => (
          <linearGradient
            id={`gradient-${r}`}
            key={r}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor={colors[0]} />
            <stop offset="1" stopColor={colors[1]} />
          </linearGradient>
        ))}
        {tiles.map((t) => (
          <clipPath id={`tile-${t.id}`} key={t.id}>
            <polygon points={hex} />
          </clipPath>
        ))}
        <filter id="token-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="1.5"
            floodColor="#344635"
            floodOpacity=".22"
          />
        </filter>
      </defs>
      <g opacity=".45" fill="none" stroke="#a2bfba" strokeWidth="1.3">
        {[
          [-294, 92],
          [267, 140],
          [-241, 315],
          [240, 360],
          [-160, -53],
          [172, -45],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-13 0q6-5 12 0t12 0M-7 7q6-5 12 0t12 0" />
          </g>
        ))}
      </g>
      <g
        transform={`translate(292 ${extended ? 35 : 5})`}
        fill="none"
        stroke="#a6b8af"
        strokeWidth="1"
      >
        <path d="M0-22V22M-16 0H16" />
        <path d="m0-17 5 17-5-4-5 4Z" fill="#9aafa2" />
        <text
          y="-30"
          textAnchor="middle"
          fill="#7f9488"
          stroke="none"
          fontSize="9"
          fontFamily="sans-serif"
        >
          N
        </text>
        <circle r="12" />
      </g>
      <g transform="translate(0 6)" opacity=".28">
        {tiles.map((t) => (
          <polygon
            key={t.id}
            points={hex}
            transform={`translate(${t.x} ${t.y}) scale(1.19)`}
            fill="#a7bfb5"
          />
        ))}
      </g>
      {tiles.map((t) => (
        <polygon
          key={t.id}
          points={hex}
          transform={`translate(${t.x} ${t.y}) scale(1.18)`}
          fill="#c8dcd5"
          stroke="#c8dcd5"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ))}
      {tiles.map((t) => (
        <g key={t.id} transform={`translate(${t.x} ${t.y})`}>
          <g className="dealt-tile" style={{
            "--deal-x": `${-t.x}px`,
            "--deal-y": `${(extended ? 249 : 166) - t.y}px`,
            "--deal-angle": `${t.id % 2 ? 42 : -42}deg`,
            animationDelay: `${((t.id * 7) % tiles.length) * 9}ms`,
          } as React.CSSProperties}>
          <title>{`${t.resource}${t.number ? (visible ? ` · ${t.number}` : " · number hidden") : " · robber starts here"}`}</title>
          <polygon
            points={hex}
            fill={`url(#gradient-${t.resource})`}
            stroke="#f7f3e6"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <g clipPath={`url(#tile-${t.id})`} opacity=".95">
            <Terrain resource={t.resource} id={t.id} />
          </g>
          {t.number ? (
            <g filter="url(#token-shadow)">
              <circle
                r="19.5"
                fill="#f9f4e3"
                stroke="#e6ddc7"
                strokeWidth="1.2"
              />
              {visible ? (
                <>
                  <text
                    y={pips ? 3 : 7}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="700"
                    fontFamily="Georgia,serif"
                    fill={
                      t.number === 6 || t.number === 8 ? "#ba5846" : "#384e3e"
                    }
                  >
                    {t.number}
                  </text>
                  {pips && (
                    <g
                      fill={
                        t.number === 6 || t.number === 8 ? "#ba5846" : "#53614c"
                      }
                    >
                      {Array.from(
                        { length: probabilityPips(t.number!) },
                        (_, i) => (
                          <circle
                            key={i}
                            cx={
                              (i - (probabilityPips(t.number!) - 1) / 2) * 4.5
                            }
                            cy="11"
                            r="1.35"
                          />
                        ),
                      )}
                    </g>
                  )}
                </>
              ) : (
                <g fill="none" stroke="#87917a" strokeWidth="1.6">
                  <path d="M-9 0q9-10 18 0-9 10-18 0Z" />
                  <circle r="3" />
                  <path d="m-7-7 14 14" stroke="#f9f4e3" strokeWidth="4" />
                  <path d="m-7-7 14 14" />
                </g>
              )}
            </g>
          ) : (
            <g fill="#8d805d" transform="translate(0 1)">
              <circle cy="-7" r="5" />
              <path d="M-5 0q-4 7-4 15h18Q9 7 5 0Z" />
              <ellipse cy="15" rx="11" ry="3" fill="#786d4d" />
            </g>
          )}
          </g>
        </g>
      ))}
    </svg>
  );
}

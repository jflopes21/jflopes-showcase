import { ARMS, bodyPath, innerEarPaths, type Mood } from '../services/guarito';

const FUR = '#E57A2E';
const FUR_DEEP = '#A9481A';
const INK = '#2A1A12';

export const Guarito = ({
  mood,
  className,
}: {
  mood: Mood;
  className?: string;
}) => {
  const open = mood === 'worried';
  const [left, right] = innerEarPaths(mood);

  return (
    <svg viewBox="0 0 200 212" className={className} aria-hidden="true">
      {mood === 'celebrating' &&
        ARMS.map((arm) => (
          <g key={arm} fill="none" strokeLinecap="round">
            <path d={arm} stroke={FUR_DEEP} strokeWidth={21} />
            <path d={arm} stroke={FUR} strokeWidth={14} />
          </g>
        ))}
      {[72, 128].map((x) => (
        <path
          key={x}
          d={`M${x - 17} 192 Q${x - 17} 206 ${x} 206 Q${x + 17} 206 ${x + 17} 192 Z`}
          fill={INK}
        />
      ))}
      <path
        d={bodyPath(mood)}
        fill={FUR}
        stroke={FUR_DEEP}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <path d={left} fill="#F4B48A" />
      <path d={right} fill="#F4B48A" />
      <path
        d="M48 160 Q100 196 152 160 Q150 190 100 194 Q50 190 48 160Z"
        fill="#C9611F"
        opacity={0.35}
      />
      <ellipse cx={100} cy={146} rx={40} ry={30} fill="#FFF1DE" />
      <path
        d="M50 170 Q100 192 150 170 L146 184 Q100 204 54 184Z"
        fill="#0F766E"
        stroke="#0A5751"
        strokeWidth={2}
      />
      {[73, 127].map((x) =>
        open ? (
          <g key={x}>
            <ellipse cx={x} cy={108} rx={9} ry={11} fill={INK} />
            <circle cx={x + 3} cy={104} r={3.4} fill="#fff" />
          </g>
        ) : (
          <path
            key={x}
            d={`M${x - 10} 111 Q${x} 98 ${x + 10} 111`}
            stroke={INK}
            strokeWidth={5.5}
            fill="none"
            strokeLinecap="round"
          />
        )
      )}
      <path d="M90 129 Q100 122 110 129 Q100 140 90 129Z" fill={INK} />
      {open ? (
        <path
          d="M87 148 q4.5 -5 9 0 q4.5 5 9 0 q4.5 -5 9 0"
          stroke={INK}
          strokeWidth={4.5}
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d="M83 141 Q100 166 117 141 Z" fill="#7A2E1A" />
          <path d="M92 153 Q100 159 108 153" fill="#F08A8A" />
        </>
      )}
    </svg>
  );
};

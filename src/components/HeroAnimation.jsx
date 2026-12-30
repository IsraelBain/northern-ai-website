import React, { useEffect, useState } from 'react';

const HOLE = { name: 'BL-84-07', dip: 50, length: 90, page: 14 };

const SAMPLES = [
  { from: '39.0', to: '40.5', rock: 'Andesite, massive', sample: '4116', au: '0.04' },
  { from: '40.5', to: '42.0', rock: 'Andesite, sheared', sample: '4117', au: '0.62' },
  { from: '42.0', to: '43.5', rock: 'Quartz vein, pyrite', sample: '4118', au: '3.80' },
  { from: '43.5', to: '45.0', rock: 'Andesite, sheared', sample: '4119', au: '1.15' },
  { from: '45.0', to: '46.5', rock: 'Andesite, massive', sample: '4120', au: '0.09' },
];

const Report = () => (
  <div className="font-typed text-[10px] sm:text-[13px] text-ink bg-panel border border-border-light p-4 sm:p-5 h-full">
    <div className="flex justify-between mb-1">
      <span>DRILL LOG</span>
      <span>Page {HOLE.page}</span>
    </div>
    <div className="mb-4">
      Hole {HOLE.name}, dip -{HOLE.dip}, bearing 180
    </div>
    <table className="w-full">
      <thead>
        <tr className="border-y border-ink text-left">
          <th className="font-normal py-1">From m</th>
          <th className="font-normal">To m</th>
          <th className="font-normal">Rock</th>
          <th className="font-normal">Sample</th>
          <th className="font-normal text-right">Au g/t</th>
        </tr>
      </thead>
      <tbody>
        {SAMPLES.map((s) => (
          <tr key={s.sample}>
            <td className="py-1.5">{s.from}</td>
            <td>{s.to}</td>
            <td className="pr-2">{s.rock}</td>
            <td>{s.sample}</td>
            <td className="text-right">{s.au}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Table = () => (
  <table className="w-full text-[13px] sm:text-sm tabular-nums">
    <thead>
      <tr className="border-t-2 border-b border-ink text-ink text-right">
        {['From m', 'To m', 'Sample', 'Au g/t', 'Page'].map((h) => (
          <th key={h} className="font-semibold py-2.5 px-1">{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {SAMPLES.map((s) => (
        <tr key={s.sample} className="border-b border-border-light text-ink text-right">
          {[s.from, s.to, s.sample, s.au, HOLE.page].map((v, i) => (
            <td key={i} className="py-3 px-1">{v}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const COLLAR = { x: 70, y: 40 };
const SCALE = 3.1;
const ANGLE = (HOLE.dip * Math.PI) / 180;
const at = (depth) => ({
  x: COLLAR.x + depth * SCALE * Math.cos(ANGLE),
  y: COLLAR.y + depth * SCALE * Math.sin(ANGLE),
});
const grade = (au) => {
  if (au >= 1) return { color: '#db4327', width: 17 };
  if (au >= 0.5) return { color: '#f08c1f', width: 13 };
  return { color: '#9a9a9a', width: 9 };
};

const Holes = () => {
  const end = at(HOLE.length);
  const best = at(42.75);
  return (
    <svg viewBox="0 0 380 280" className="w-full h-full" role="img" aria-label="Section of invented hole BL-84-07 with 3.80 g/t gold from 42.0 to 43.5 metres">
      {[25, 50].map((depth) => (
        <g key={depth}>
          <path d={`M20 ${COLLAR.y + depth * SCALE}H360`} stroke="#dcdcdc" />
          <text x="20" y={COLLAR.y + depth * SCALE - 5} fontSize="11" fill="#6b6b6b">{depth} m below surface</text>
        </g>
      ))}
      <path d={`M20 ${COLLAR.y}H360`} stroke="#161616" strokeWidth="1.5" />
      <path d={`M${COLLAR.x} ${COLLAR.y}L${end.x} ${end.y}`} stroke="#7a7a7a" strokeWidth="4" />
      {SAMPLES.map((s) => {
        const a = at(Number(s.from));
        const b = at(Number(s.to));
        const { color, width } = grade(Number(s.au));
        return <path key={s.sample} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke={color} strokeWidth={width} />;
      })}
      <circle cx={COLLAR.x} cy={COLLAR.y} r="6" fill="#426E6F" />
      <text x={COLLAR.x} y={COLLAR.y - 13} textAnchor="middle" fontSize="13" fontWeight="600" fill="#161616">{HOLE.name}</text>
      <text x={best.x + 24} y={best.y - 6} fontSize="13" fontWeight="600" fill="#161616">3.80 g/t over 1.5 m</text>
    </svg>
  );
};

const STAGES = [
  { name: 'The report', View: Report },
  { name: 'The table', View: Table },
  { name: 'The hole', View: Holes },
];

const HeroAnimation = () => {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 4000);
    return () => clearInterval(timer);
  }, [playing]);

  const choose = (i) => {
    setPlaying(false);
    setStage(i);
  };

  return (
    <div>
      <div className="flex border-b border-border-light mb-5">
        {STAGES.map(({ name }, i) => (
          <button
            key={name}
            onClick={() => choose(i)}
            aria-pressed={i === stage}
            className={`flex-1 text-left text-sm pb-2.5 -mb-px border-b-2 transition-colors ${
              i === stage ? 'border-ink text-ink font-semibold' : 'border-transparent text-text-muted hover:text-ink'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid h-[280px]">
        {STAGES.map(({ name, View }, i) => (
          <div
            key={name}
            aria-hidden={i !== stage}
            className={`[grid-area:1/1] min-w-0 h-[280px] transition-opacity duration-500 ${i === stage ? 'opacity-100' : 'opacity-0'}`}
          >
            <View />
          </div>
        ))}
      </div>
      <p className="text-xs text-text-muted mt-4">Invented data, for illustration.</p>
    </div>
  );
};

export default HeroAnimation;

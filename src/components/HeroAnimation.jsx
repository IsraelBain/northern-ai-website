import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const DATA = {
  property: 'Birch Lake',
  hole: 'BL-84-07',
  from: '42.0',
  to: '43.5',
  au: '3.8',
  dip: -50,
  azimuth: 180,
  source: 'p. 14',
};

/* Stage 1: Scanned log sheet */
const ScannedLog = () => {
  const lines = [
    { label: 'Property', value: DATA.property },
    { label: 'Hole ID', value: DATA.hole },
    { label: 'From (m)', value: DATA.from },
    { label: 'To (m)', value: DATA.to },
    { label: 'Au (g/t)', value: DATA.au },
    { label: 'Dip', value: `${DATA.dip}\u00B0` },
    { label: 'Azimuth', value: `${DATA.azimuth}\u00B0` },
  ];

  return (
    <div
      className="w-full h-full rounded p-5 font-mono text-sm"
      style={{
        backgroundColor: '#F3EDE1',
        backgroundImage:
          'repeating-linear-gradient(transparent, transparent 27px, #C8BFAB33 27px, #C8BFAB33 28px)',
      }}
    >
      <div className="text-text-muted text-xs mb-4">
        DRILL LOG (unverified historical)
      </div>
      {lines.map((line, i) => (
        <motion.div
          key={line.label}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15, duration: 0.3 }}
          className="flex justify-between py-0.5"
        >
          <span className="text-text-muted">{line.label}</span>
          <span className="text-ink font-medium">{line.value}</span>
        </motion.div>
      ))}
    </div>
  );
};

/* Stage 2: Table row */
const TableRow = () => {
  const headers = ['Hole', 'From', 'To', 'Au g/t', 'Source'];
  const values = [DATA.hole, DATA.from, DATA.to, DATA.au, DATA.source];

  return (
    <div className="w-full h-full flex flex-col justify-center px-2">
      <table className="w-full text-sm" style={{ fontFeatureSettings: '"tnum"' }}>
        <thead>
          <motion.tr
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {headers.map((h) => (
              <th
                key={h}
                className="text-left text-text-muted font-medium text-xs pb-3 pr-3 border-b border-border-light"
              >
                {h}
              </th>
            ))}
          </motion.tr>
        </thead>
        <tbody>
          <motion.tr
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            {values.map((v, i) => (
              <td key={i} className="text-ink py-3 pr-3 font-medium">
                {v}
              </td>
            ))}
          </motion.tr>
        </tbody>
      </table>
    </div>
  );
};

/* Stage 3: Section view SVG */
const SectionView = () => {
  const dipRad = (DATA.dip * Math.PI) / 180;
  const holeLength = 120;
  const startX = 100;
  const startY = 30;
  const endX = startX + holeLength * Math.cos(dipRad + Math.PI / 2);
  const endY = startY + holeLength * Math.sin(dipRad + Math.PI / 2);

  /* Interval highlight */
  const totalDepth = 100;
  const fromFrac = parseFloat(DATA.from) / totalDepth;
  const toFrac = parseFloat(DATA.to) / totalDepth;
  const intStartX = startX + (endX - startX) * fromFrac;
  const intStartY = startY + (endY - startY) * fromFrac;
  const intEndX = startX + (endX - startX) * toFrac;
  const intEndY = startY + (endY - startY) * toFrac;

  /* Label position */
  const labelX = (intStartX + intEndX) / 2 + 18;
  const labelY = (intStartY + intEndY) / 2;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-2">
      <svg viewBox="0 0 200 160" className="w-full max-w-[280px]" role="img" aria-label="Cross-section showing drill hole BL-84-07 with gold intercept at 42 to 43.5 metres">
        {/* Depth ticks */}
        {[0, 25, 50, 75, 100].map((d) => {
          const frac = d / totalDepth;
          const tx = startX + (endX - startX) * frac - 24;
          const ty = startY + (endY - startY) * frac;
          return (
            <text key={d} x={tx} y={ty + 3} className="fill-text-muted" fontSize="7" fontFamily="Inter">
              {d}m
            </text>
          );
        })}

        {/* Surface line */}
        <motion.line
          x1="10" y1="28" x2="190" y2="28"
          stroke="#C8BFAB"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6 }}
        />

        {/* Collar marker */}
        <circle cx={startX} cy={startY} r="3" fill="#426E6F" />

        {/* Drill hole trace */}
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke="#1D2F30"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        />

        {/* Interval highlight */}
        <motion.line
          x1={intStartX}
          y1={intStartY}
          x2={intEndX}
          y2={intEndY}
          stroke="#D8C7A6"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.4 }}
        />

        {/* Label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.4 }}
        >
          <text
            x={labelX}
            y={labelY}
            fontSize="9"
            fontFamily="Inter"
            fontWeight="600"
            className="fill-ink"
          >
            {DATA.au} g/t Au
          </text>
          <text
            x={labelX}
            y={labelY + 11}
            fontSize="7"
            fontFamily="Inter"
            className="fill-text-muted"
          >
            {DATA.from}{'\u2013'}{DATA.to} m
          </text>
        </motion.g>
      </svg>
    </div>
  );
};

/* Static fallback for reduced motion */
const StaticView = () => (
  <div className="w-full space-y-6 px-1">
    <div>
      <div className="text-xs text-text-muted mb-2">1. Scanned log</div>
      <div
        className="rounded p-4 font-mono text-xs"
        style={{ backgroundColor: '#F3EDE1' }}
      >
        <div className="flex justify-between"><span className="text-text-muted">Hole ID</span><span className="text-ink">{DATA.hole}</span></div>
        <div className="flex justify-between"><span className="text-text-muted">From</span><span className="text-ink">{DATA.from} m</span></div>
        <div className="flex justify-between"><span className="text-text-muted">To</span><span className="text-ink">{DATA.to} m</span></div>
        <div className="flex justify-between"><span className="text-text-muted">Au</span><span className="text-ink">{DATA.au} g/t</span></div>
      </div>
    </div>
    <div>
      <div className="text-xs text-text-muted mb-2">2. Compiled table</div>
      <table className="w-full text-xs" style={{ fontFeatureSettings: '"tnum"' }}>
        <thead>
          <tr>
            {['Hole', 'From', 'To', 'Au g/t', 'Source'].map((h) => (
              <th key={h} className="text-left text-text-muted font-medium pb-2 pr-2 border-b border-border-light">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {[DATA.hole, DATA.from, DATA.to, DATA.au, DATA.source].map((v, i) => (
              <td key={i} className="text-ink py-2 pr-2">{v}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
    <div>
      <div className="text-xs text-text-muted mb-2">3. Section view</div>
      <svg viewBox="0 0 200 100" className="w-full max-w-[240px]" role="img" aria-label="Static cross-section of drill hole">
        <line x1="10" y1="20" x2="190" y2="20" stroke="#C8BFAB" strokeWidth="1.5" />
        <circle cx="100" cy="20" r="3" fill="#426E6F" />
        <line x1="100" y1="20" x2="170" y2="90" stroke="#1D2F30" strokeWidth="1.5" />
        <line x1="129" y1="49" x2="132" y2="52" stroke="#D8C7A6" strokeWidth="6" strokeLinecap="round" />
        <text x="140" y="52" fontSize="8" fontFamily="Inter" fontWeight="600" fill="#1D2F30">{DATA.au} g/t Au</text>
      </svg>
    </div>
  </div>
);

const STAGE_DURATION = 2000;
const HOLD_DURATION = 3000;
const TOTAL_CYCLE = STAGE_DURATION * 3 + HOLD_DURATION;

const stages = [ScannedLog, TableRow, SectionView];

const HeroAnimation = () => {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let timers = [];
    const run = () => {
      setStage(0);
      /* Schedule stage transitions */
      timers.push(setTimeout(() => setStage(1), STAGE_DURATION));
      timers.push(setTimeout(() => setStage(2), STAGE_DURATION * 2));
      timers.push(setTimeout(run, TOTAL_CYCLE));
    };
    run();

    return () => timers.forEach(clearTimeout);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="border border-border-light rounded-lg p-5">
        <StaticView />
      </div>
    );
  }

  const StageComponent = stages[stage];

  return (
    <div className="border border-border-light rounded-lg p-5 relative min-h-[280px] md:min-h-[320px] flex flex-col">
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <StageComponent />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="text-xs text-text-muted mt-3 text-center">Invented data for illustration</p>
    </div>
  );
};

export default HeroAnimation;

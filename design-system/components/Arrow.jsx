// Solid and dashed arrows with square corners ending in diamond
const ArrowSolid = ({ x1, y1, x2, y2, size = 12 }) => (
  <svg viewBox={`0 0 ${x2} ${y2}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
    <line x1={x1} y1={y1} x2={x2 - size / 2} y2={y2 - size / 2} stroke="currentColor" strokeWidth="2"/>
    {/* Diamond endpoint */}
    <polygon points={`${x2},${y2} ${x2 - size / 2},${y2 - size / 4} ${x2 - size},${y2 - size / 2} ${x2 - size / 2},${y2 - size * 0.75}`} fill="currentColor"/>
  </svg>
);

const ArrowDashed = ({ x1, y1, x2, y2, size = 12 }) => (
  <svg viewBox={`0 0 ${x2} ${y2}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
    <line x1={x1} y1={y1} x2={x2 - size / 2} y2={y2 - size / 2} stroke="currentColor" strokeWidth="2" strokeDasharray="4,4"/>
    {/* Diamond endpoint */}
    <polygon points={`${x2},${y2} ${x2 - size / 2},${y2 - size / 4} ${x2 - size},${y2 - size / 2} ${x2 - size / 2},${y2 - size * 0.75}`} fill="currentColor"/>
  </svg>
);

export { ArrowSolid, ArrowDashed };
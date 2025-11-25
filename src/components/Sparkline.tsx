interface SparklineProps {
  data: number[];
  labels?: string[];
  color?: string;
  height?: number;
  showDots?: boolean;
}

export default function Sparkline({
  data,
  labels,
  color = '#0d9488',
  height = 40,
  showDots = false
}: SparklineProps) {
  if (data.length === 0) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;

  const width = 100;
  const padding = 0;
  const bottomPadding = 0;
  const plotHeight = height - padding - bottomPadding;
  const plotWidth = width - padding * 2;

  const xStep = data.length > 1 ? plotWidth / (data.length - 1) : 0;

  const getY = (value: number) => {
    if (range === 0) return padding + plotHeight / 2;
    return padding + plotHeight - ((value - min) / range) * plotHeight;
  };

  const getX = (index: number) => {
    return padding + index * xStep;
  };

  const path = data.map((value, i) => {
    const x = getX(i);
    const y = getY(value);
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(' ');

  const areaPath = `${path} L ${getX(data.length - 1)} ${height} L ${padding} ${height} Z`;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="overflow-visible"
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {showDots && data.map((value, i) => (
        <circle
          key={i}
          cx={getX(i)}
          cy={getY(value)}
          r="2"
          fill={color}
        />
      ))}
    </svg>
  );
}

interface SingleLineChartProps {
  data: {
    month: string;
    value: number;
  }[];
  color?: string;
  showDots?: boolean;
}

function SingleLineChart({ data, color = '#3B82F6', showDots = true }: SingleLineChartProps) {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  const chartHeight = 240;
  const chartWidth = 800;
  const padding = { top: 30, right: 40, bottom: 40, left: 50 };
  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;

  const xStep = plotWidth / (data.length - 1);

  const getY = (value: number) => {
    if (range === 0) return padding.top + plotHeight / 2;
    return padding.top + plotHeight - ((value - minValue) / range) * plotHeight;
  };

  const getX = (index: number) => {
    return padding.left + (data.length - 1 - index) * xStep;
  };

  const path = data.map((point, i) => {
    const x = getX(i);
    const y = getY(point.value);
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(' ');

  const yAxisSteps = 5;
  const yAxisValues = Array.from({ length: yAxisSteps + 1 }, (_, i) => {
    return Math.round(minValue + (range / yAxisSteps) * i);
  });

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.8" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </linearGradient>
        </defs>

        {yAxisValues.map((value, i) => {
          const y = getY(value);
          return (
            <g key={i}>
              <line
                x1={padding.left}
                y1={y}
                x2={chartWidth - padding.right}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padding.left - 10}
                y={y}
                textAnchor="end"
                alignmentBaseline="middle"
                fontSize="12"
                fill="#64748B"
                fontFamily="system-ui"
                fontWeight="500"
              >
                {value}
              </text>
            </g>
          );
        })}

        <path
          d={path}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {showDots && data.map((point, i) => {
          const x = getX(i);
          const y = getY(point.value);
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="5"
                fill="white"
                stroke={color}
                strokeWidth="2.5"
                className="hover:r-7 transition-all cursor-pointer"
              />
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                fontSize="11"
                fill="#1e293b"
                fontFamily="system-ui"
                fontWeight="600"
              >
                {point.value}
              </text>
            </g>
          );
        })}

        {data.map((point, i) => (
          <text
            key={`label-${i}`}
            x={getX(i)}
            y={chartHeight - 10}
            textAnchor="middle"
            fontSize="12"
            fill="#475569"
            fontFamily="system-ui"
            fontWeight="500"
          >
            {point.month}
          </text>
        ))}
      </svg>
    </div>
  );
}

export default SingleLineChart;

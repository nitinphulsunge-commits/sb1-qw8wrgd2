interface LineChartProps {
  data: {
    month: string;
    applied: number;
    shortlisted: number;
  }[];
}

function LineChart({ data }: LineChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-80 flex items-center justify-center text-slate-400">
        No data available
      </div>
    );
  }

  const maxValue = Math.max(
    ...data.map(d => Math.max(d.applied, d.shortlisted)),
    1
  );

  const chartHeight = 320;
  const chartWidth = 1000;
  const padding = { top: 40, right: 40, bottom: 40, left: 20 };
  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;

  const xStep = data.length > 1 ? plotWidth / (data.length - 1) : plotWidth / 2;

  const getY = (value: number) => {
    return padding.top + plotHeight - (value / maxValue) * plotHeight;
  };

  const getX = (index: number) => {
    return padding.left + (data.length - 1 - index) * xStep;
  };

  const appliedPath = data.map((point, i) => {
    const x = getX(i);
    const y = getY(point.applied);
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(' ');

  const shortlistedPath = data.map((point, i) => {
    const x = getX(i);
    const y = getY(point.shortlisted);
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(' ');

  const yAxisSteps = 5;
  const yAxisValues = Array.from({ length: yAxisSteps + 1 }, (_, i) => {
    return Math.round((maxValue / yAxisSteps) * i);
  });

  return (
    <div className="w-full">
      <div className="flex gap-6 justify-end mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-700 font-medium">Shortlisted</span>
          <div className="w-8 h-0.5 bg-blue-900"></div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-700 font-medium">Applied</span>
          <div className="w-8 h-0.5 bg-red-400"></div>
        </div>
      </div>

      <svg
        width="100%"
        height={chartHeight}
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="overflow-visible"
      >

        <path
          d={appliedPath}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {data.map((point, i) => (
          <circle
            key={`applied-${i}`}
            cx={getX(i)}
            cy={getY(point.applied)}
            r="4"
            fill="#fca5a5"
            className="hover:r-6 transition-all cursor-pointer"
          />
        ))}

        <path
          d={shortlistedPath}
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {data.map((point, i) => (
          <circle
            key={`shortlisted-${i}`}
            cx={getX(i)}
            cy={getY(point.shortlisted)}
            r="4"
            fill="#1e3a8a"
            className="hover:r-6 transition-all cursor-pointer"
          />
        ))}

        {data.map((point, i) => (
          <text
            key={`label-${i}`}
            x={getX(i)}
            y={chartHeight - 10}
            textAnchor="middle"
            fontSize="16"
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

export default LineChart;

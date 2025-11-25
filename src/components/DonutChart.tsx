interface DonutChartProps {
  data: {
    label: string;
    value: number;
    color: string;
  }[];
  centerText: string;
  subtitle: string;
}

function DonutChart({ data, centerText, subtitle }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  let currentAngle = -90;
  const radius = 80;
  const centerX = 100;
  const centerY = 100;
  const strokeWidth = 28;

  const createArc = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(centerX, centerY, radius, endAngle);
    const end = polarToCartesian(centerX, centerY, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return [
      'M', start.x, start.y,
      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(' ');
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-4">
      <div className="relative">
        <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />

          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const angle = (percentage / 100) * 360;
            const arcPath = createArc(currentAngle, currentAngle + angle);
            currentAngle += angle;

            return (
              <path
                key={index}
                d={arcPath}
                fill="none"
                stroke={item.color}
                strokeWidth={strokeWidth}
                className="transition-all duration-300 hover:opacity-80"
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl font-semibold text-slate-900">
            {centerText}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-center text-sm text-slate-600 font-medium">
          {subtitle}
        </div>
        <div className="flex items-center justify-center gap-6">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-4 h-4"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-slate-700 font-medium">
                {item.label} ({((item.value / total) * 100).toFixed(0)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DonutChart;

interface VerticalBarChartProps {
  data: {
    label: string;
    value: number;
    targetDays?: number;
  }[];
  showTarget?: boolean;
}

function VerticalBarChart({ data, showTarget = true }: VerticalBarChartProps) {
  const reversedData = [...data].reverse();
  const maxValue = Math.max(...data.map(d => d.value));
  const hasTargets = data.some(item => item.targetDays !== undefined);

  return (
    <div>
      <div className="flex justify-center gap-8 px-4 w-full flex-row-reverse">
        {reversedData.map((item, index) => {
          const height = (item.value / maxValue) * 100;
          const isOverTarget = item.targetDays && item.value > item.targetDays;
          const barColor = isOverTarget ? '#FF7A7A' : '#3D537E';

          return (
            <div key={index} className="flex flex-col items-center" style={{ width: '56px' }}>
              {showTarget && (
                <div className="text-xs font-semibold text-slate-700 text-center mb-3">
                  {item.targetDays || '-'}
                </div>
              )}

              <div className="relative flex items-end justify-center w-full" style={{ height: '240px' }}>
                <div
                  className="w-full hover:opacity-90 transition-all duration-300 flex items-center justify-center rounded-none"
                  style={{ height: `${height}%`, backgroundColor: barColor }}
                >
                  <span className="text-xs font-medium text-white">
                    {item.value}
                  </span>
                </div>
              </div>

              <div className="text-xs font-medium text-slate-700 text-center leading-tight mt-1.5">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VerticalBarChart;

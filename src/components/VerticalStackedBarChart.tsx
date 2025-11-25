interface VerticalStackedBarChartProps {
  data: {
    entity?: string;
    month?: string;
    open: number;
    closed: number;
  }[];
}

function VerticalStackedBarChart({ data }: VerticalStackedBarChartProps) {
  const reversedData = [...data].reverse();
  const maxTotal = Math.max(...data.map(d => d.open + d.closed));

  return (
    <div className="space-y-3">
      <div className="flex gap-4 justify-end">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-700 font-medium">Closed</span>
          <div className="w-3 h-3" style={{ backgroundColor: '#3D537E' }}></div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-700 font-medium">Open</span>
          <div className="w-3 h-3" style={{ backgroundColor: '#FF6B6B' }}></div>
        </div>
      </div>

      <div className="flex justify-center gap-8 px-4 flex-row-reverse">
        {reversedData.map((item, index) => {
          const total = item.open + item.closed;
          const openPercentage = (item.open / total) * 100;
          const closedPercentage = (item.closed / total) * 100;
          const barHeight = (total / maxTotal) * 100;
          const label = item.entity ? item.entity.split(' ')[0] : item.month || '';

          return (
            <div key={index} className="flex flex-col items-center">
              <div className="text-xs font-semibold text-slate-700 text-center mb-1.5">
                {total}
              </div>
              <div className="relative w-full flex items-end justify-center" style={{ height: '180px' }}>
                <div
                  className="flex flex-col rounded-none gap-0.5"
                  style={{ height: `${barHeight}%`, width: '40px' }}
                >
                  <div
                    className="hover:opacity-90 transition-opacity flex items-center justify-center"
                    style={{ height: `${closedPercentage}%`, backgroundColor: '#3D537E' }}
                  >
                    {item.closed > 0 && (
                      <span className="text-xs font-medium text-white">{item.closed}</span>
                    )}
                  </div>
                  <div
                    className="hover:opacity-90 transition-opacity flex items-center justify-center"
                    style={{ height: `${openPercentage}%`, backgroundColor: '#FF6B6B' }}
                  >
                    {item.open > 0 && (
                      <span className="text-xs font-medium text-white">{item.open}</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-xs font-medium text-slate-600 text-center leading-tight mt-1.5">
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VerticalStackedBarChart;

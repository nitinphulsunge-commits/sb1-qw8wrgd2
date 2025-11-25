interface StackedBarChartProps {
  data: {
    entity: string;
    open: number;
    closed: number;
  }[];
}

function StackedBarChart({ data }: StackedBarChartProps) {
  const maxTotal = Math.max(...data.map(d => d.open + d.closed));

  return (
    <div className="space-y-6">
      <div className="flex gap-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4" style={{ backgroundColor: '#FF6B6B' }}></div>
          <span className="text-sm text-slate-700">Open Positions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4" style={{ backgroundColor: '#00BFA6' }}></div>
          <span className="text-sm text-slate-700">Closed Positions</span>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="flex-1 space-y-3">
        {data.map((item, index) => {
          const total = item.open + item.closed;
          const openPercentage = (item.open / total) * 100;
          const closedPercentage = (item.closed / total) * 100;
          const barWidth = (total / maxTotal) * 100;

          return (
            <div key={index} className="flex items-center gap-4">
              <div className="w-48 text-sm text-slate-700 font-medium">
                {item.entity}
              </div>
              <div className="flex-1 flex items-center gap-2">
                <div
                  className="h-18 flex overflow-hidden border border-slate-200 rounded-none"
                  style={{ width: `${barWidth * 0.5}%` }}
                >
                  <div
                    className="hover:opacity-90 transition-opacity flex items-center justify-center"
                    style={{ width: `${openPercentage}%`, backgroundColor: '#FF6B6B' }}
                  >
                    {item.open > 0 && (
                      <span className="text-xs font-semibold text-white px-2">
                        {item.open}
                      </span>
                    )}
                  </div>
                  <div
                    className="hover:opacity-90 transition-opacity flex items-center justify-center"
                    style={{ width: `${closedPercentage}%`, backgroundColor: '#00BFA6' }}
                  >
                    {item.closed > 0 && (
                      <span className="text-xs font-semibold text-white px-2">
                        {item.closed}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-sm text-slate-600 font-semibold min-w-[3rem]">
                  {total}
                </span>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}

export default StackedBarChart;

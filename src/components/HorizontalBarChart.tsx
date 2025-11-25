interface HorizontalBarChartProps {
  data: {
    grade?: string;
    label?: string;
    open?: number;
    closed?: number;
    value?: number;
  }[];
}

function HorizontalBarChart({ data }: HorizontalBarChartProps) {
  const hasOldFormat = data.length > 0 && 'grade' in data[0];

  if (!hasOldFormat) {
    const reversedData = [...data].reverse();
    const maxValue = Math.max(...data.map(d => d.value || 0));

    return (
      <div className="space-y-3 w-full">
        {reversedData.map((item, index) => {
          const width = ((item.value || 0) / maxValue) * 100;

          return (
            <div key={index} className="flex items-center gap-4 flex-row-reverse">
              <div className="w-36 text-xs text-slate-700 font-medium truncate text-right">
                {item.label}
              </div>
              <div className="flex-1 flex items-center justify-end">
                <div
                  className="h-6 hover:opacity-90 transition-opacity flex items-center justify-end px-3 rounded"
                  style={{ width: `${width}%`, backgroundColor: '#3B82F6' }}
                >
                  <span className="text-xs font-semibold text-white">
                    {item.value}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const reversedData = [...data].reverse();
  const maxTotal = Math.max(...data.map(d => (d.open || 0) + (d.closed || 0)));

  return (
    <div className="space-y-4 w-full">
      {reversedData.map((item, index) => {
        const total = (item.open || 0) + (item.closed || 0);
        const openWidth = ((item.open || 0) / maxTotal) * 100;
        const closedWidth = ((item.closed || 0) / maxTotal) * 100;

        return (
          <div key={index} className="flex items-center gap-4 flex-row-reverse">
            <div className="w-40 text-xs text-slate-700 font-medium truncate text-right">
              {item.grade}
            </div>
            <div className="flex-1 flex items-center justify-end">
              <div className="flex gap-0.5 items-center flex-1 flex-row-reverse">
                <div
                  className="h-5 hover:opacity-90 transition-opacity flex items-center justify-end border border-slate-200 rounded-none"
                  style={{ width: `${openWidth}%`, backgroundColor: '#FF6B6B' }}
                >
                  {(item.open || 0) > 0 && (
                    <span className="text-xs font-medium text-white px-2">
                      {item.open}
                    </span>
                  )}
                </div>
                <div
                  className="h-5 hover:opacity-90 transition-opacity flex items-center justify-end border border-slate-200 rounded-none"
                  style={{ width: `${closedWidth}%`, backgroundColor: '#3D537E' }}
                >
                  {(item.closed || 0) > 0 && (
                    <span className="text-xs font-medium text-white px-2">
                      {item.closed}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default HorizontalBarChart;

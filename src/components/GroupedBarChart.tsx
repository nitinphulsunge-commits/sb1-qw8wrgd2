interface GroupedBarChartProps {
  data: {
    label: string;
    value1: number;
    value2: number;
  }[];
  label1?: string;
  label2?: string;
  color1?: string;
  color2?: string;
}

function GroupedBarChart({
  data,
  label1 = 'Series 1',
  label2 = 'Series 2',
  color1 = '#3B82F6',
  color2 = '#10B981'
}: GroupedBarChartProps) {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.flatMap(d => [d.value1, d.value2]));
  const chartHeight = 300;
  const barWidth = 20;
  const groupGap = 40;
  const barGap = 4;

  return (
    <div className="w-full h-full">
      <div className="flex gap-6 justify-center mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: color1 }}></div>
          <span className="text-xs text-slate-700 font-medium">{label1}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: color2 }}></div>
          <span className="text-xs text-slate-700 font-medium">{label2}</span>
        </div>
      </div>

      <div className="flex justify-center items-end gap-2" style={{ height: `${chartHeight}px` }}>
        {data.map((item, index) => {
          const height1 = (item.value1 / maxValue) * (chartHeight - 60);
          const height2 = (item.value2 / maxValue) * (chartHeight - 60);

          return (
            <div key={index} className="flex flex-col items-center" style={{ gap: '8px' }}>
              <div className="flex items-end gap-1">
                <div className="flex flex-col items-center">
                  <div
                    className="rounded-t hover:opacity-90 transition-opacity flex items-end justify-center pb-1"
                    style={{
                      width: `${barWidth}px`,
                      height: `${height1}px`,
                      backgroundColor: color1,
                      minHeight: '20px'
                    }}
                  >
                    <span className="text-xs font-semibold text-white">{item.value1}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div
                    className="rounded-t hover:opacity-90 transition-opacity flex items-end justify-center pb-1"
                    style={{
                      width: `${barWidth}px`,
                      height: `${height2}px`,
                      backgroundColor: color2,
                      minHeight: '20px'
                    }}
                  >
                    <span className="text-xs font-semibold text-white">{item.value2}</span>
                  </div>
                </div>
              </div>

              <div className="text-xs font-medium text-slate-700 text-center max-w-[60px] leading-tight">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GroupedBarChart;

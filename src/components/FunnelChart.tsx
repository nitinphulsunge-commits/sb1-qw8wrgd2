interface FunnelChartProps {
  data: {
    stage: string;
    value: number;
    percentage: number;
  }[];
}

export default function FunnelChart({ data }: FunnelChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const colors = ['#00BFA6', '#14B8A6', '#0D9488', '#0F766E', '#115E59'];

  return (
    <div className="flex flex-col items-center justify-center py-6 px-4">
      <div className="w-full max-w-md space-y-2">
        {data.map((item, index) => {
          const widthPercentage = (item.value / maxValue) * 100;
          const color = colors[index % colors.length];

          return (
            <div key={index} className="flex flex-col items-center">
              <div
                className="relative flex items-center justify-center transition-all duration-300 hover:opacity-90 border-2 border-white shadow-md"
                style={{
                  width: `${widthPercentage}%`,
                  minWidth: '60%',
                  height: '60px',
                  backgroundColor: color,
                  clipPath: index === 0
                    ? 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)'
                    : index === data.length - 1
                    ? 'polygon(5% 0%, 95% 0%, 90% 100%, 10% 100%)'
                    : 'polygon(5% 0%, 95% 0%, 90% 100%, 10% 100%)'
                }}
              >
                <div className="text-center z-10">
                  <div className="text-sm font-semibold text-white">
                    {item.stage}
                  </div>
                  <div className="text-lg font-bold text-white">
                    {item.value.toLocaleString()} ({item.percentage}%)
                  </div>
                </div>
              </div>
              {index < data.length - 1 && (
                <div className="text-xs text-slate-500 font-medium my-1">
                  ↓ {Math.round((data[index + 1].value / item.value) * 100)}% conversion
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

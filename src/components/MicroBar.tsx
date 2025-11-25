interface MicroBarProps {
  data: { value: number; color: string }[];
  labels?: string[];
  height?: number;
  gap?: number;
}

export default function MicroBar({ data, labels, height = 50, gap = 4 }: MicroBarProps) {
  if (data.length === 0) return null;

  const max = Math.max(...data.map(d => d.value));
  const width = 100;

  return (
    <div className="flex items-end justify-between w-full h-full" style={{ gap: `${gap}px` }}>
      {data.map((item, index) => {
        const barHeight = max > 0 ? (item.value / max) * 100 : 0;

        return (
          <div
            key={index}
            className="flex-1 rounded-t transition-all duration-300 hover:opacity-80"
            style={{
              backgroundColor: item.color,
              height: `${barHeight}%`,
              minHeight: barHeight > 0 ? '4px' : '0px'
            }}
          />
        );
      })}
    </div>
  );
}

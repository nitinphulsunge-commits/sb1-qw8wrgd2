interface AvgTimeToCloseProps {
  data: {
    department: string;
    avgDays: number;
    targetDays: number;
  }[];
}

function AvgTimeToClose({ data }: AvgTimeToCloseProps) {
  const maxValue = Math.max(...data.map(d => Math.max(d.avgDays, d.targetDays))) + 10;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-center px-2 gap-4">
        {data.map((item, index) => {
          const avgHeight = (item.avgDays / maxValue) * 100;
          const targetHeight = (item.targetDays / maxValue) * 100;
          const isAboveTarget = item.avgDays > item.targetDays;

          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-3">
              {/* Target number label at the top */}
              <div className="text-center">
                <div className="text-xs text-slate-500 mb-1">Target</div>
                <div className="text-base font-semibold text-slate-700">{item.targetDays}</div>
              </div>

              <div className="w-full flex items-end justify-center gap-6 h-96">
                {/* Avg Days Bar */}
                <div className="relative flex-1 max-w-[60px] flex flex-col justify-end">
                  <div
                    className={`w-full hover:opacity-90 transition-all duration-300 flex items-end justify-center pb-2 border-2 rounded-none ${
                      isAboveTarget
                        ? 'bg-gradient-to-t from-red-500 to-red-400 border-red-600'
                        : 'bg-gradient-to-t from-emerald-500 to-emerald-400 border-emerald-600'
                    }`}
                    style={{ height: `${avgHeight}%` }}
                  >
                    <span className="text-sm font-bold text-white">
                      {item.avgDays}
                    </span>
                  </div>
                </div>

                {/* Target Bar */}
                <div className="relative flex-1 max-w-[60px] flex flex-col justify-end">
                  <div
                    className="w-full bg-gradient-to-t from-slate-400 to-slate-300 hover:opacity-90 transition-all duration-300 flex items-end justify-center pb-2 border-2 border-slate-500 rounded-none"
                    style={{ height: `${targetHeight}%` }}
                  >
                    <span className="text-sm font-bold text-white">
                      {item.targetDays}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-xs font-semibold text-slate-700 leading-tight max-w-[140px]">
                  {item.department}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-8 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-emerald-400 border-2 border-emerald-600"></div>
          <span className="text-sm text-slate-700 font-medium">Avg (At/Below Target) (time in days)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-red-500 to-red-400 border-2 border-red-600"></div>
          <span className="text-sm text-slate-700 font-medium">Avg (Above Target) (time in days)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-slate-400 to-slate-300 border-2 border-slate-500"></div>
          <span className="text-sm text-slate-700 font-medium">Target (time in days)</span>
        </div>
      </div>
    </div>
  );
}

export default AvgTimeToClose;

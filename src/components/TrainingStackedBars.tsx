interface TrainingStackedBarsProps {
  data: {
    month: string;
    technical: number;
    softSkills: number;
    compliance: number;
  }[];
}

function TrainingStackedBars({ data }: TrainingStackedBarsProps) {
  const maxTotal = Math.max(...data.map(d => d.technical + d.softSkills + d.compliance));

  return (
    <div className="space-y-6">
      <div className="flex gap-4 justify-center flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-900"></div>
          <span className="text-xs text-slate-700 font-medium">Technical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-teal-500"></div>
          <span className="text-xs text-slate-700 font-medium">Soft Skills</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-400"></div>
          <span className="text-xs text-slate-700 font-medium">Compliance</span>
        </div>
      </div>

      <div className="flex justify-center gap-6 px-4">
        {data.map((item, index) => {
          const total = item.technical + item.softSkills + item.compliance;
          const technicalHeight = (item.technical / maxTotal) * 100;
          const softSkillsHeight = (item.softSkills / maxTotal) * 100;
          const complianceHeight = (item.compliance / maxTotal) * 100;

          return (
            <div key={index} className="flex flex-col items-center" style={{ width: '56px' }}>
              <div className="relative flex flex-col-reverse items-center w-full" style={{ height: '240px' }}>
                <div
                  className="w-full hover:opacity-90 transition-all duration-300 flex items-center justify-center"
                  style={{ height: `${technicalHeight}%`, backgroundColor: '#1e3a8a' }}
                >
                  {item.technical > 0 && (
                    <span className="text-xs font-medium text-white">
                      {item.technical}
                    </span>
                  )}
                </div>
                <div
                  className="w-full hover:opacity-90 transition-all duration-300 flex items-center justify-center"
                  style={{ height: `${softSkillsHeight}%`, backgroundColor: '#14b8a6' }}
                >
                  {item.softSkills > 0 && (
                    <span className="text-xs font-medium text-white">
                      {item.softSkills}
                    </span>
                  )}
                </div>
                <div
                  className="w-full hover:opacity-90 transition-all duration-300 flex items-center justify-center"
                  style={{ height: `${complianceHeight}%`, backgroundColor: '#fbbf24' }}
                >
                  {item.compliance > 0 && (
                    <span className="text-xs font-medium text-white">
                      {item.compliance}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-xs font-medium text-slate-700 text-center leading-tight mt-2">
                {item.month}
              </div>
              <div className="text-xs font-semibold text-slate-900 text-center mt-1">
                {total}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TrainingStackedBars;

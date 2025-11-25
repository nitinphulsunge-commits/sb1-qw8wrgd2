import { ChevronRight } from 'lucide-react';

interface FunnelStage {
  label: string;
  value: string | number;
}

interface RecruitmentFunnelStripProps {
  stages: FunnelStage[];
}

export default function RecruitmentFunnelStrip({ stages }: RecruitmentFunnelStripProps) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
      <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
        <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
          Recruitment Funnel Summary
        </h2>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between px-5 gap-3">
          {stages.map((stage, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center" style={{ width: '288px' }}>
                <div className="w-full h-[120px] bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg shadow-lg hover:shadow-xl transition-all group border-2 border-white/50 flex flex-col items-center justify-center px-4 py-4">
                  <div className="text-xs font-semibold text-white/90 mb-1.5 text-center uppercase tracking-wider">
                    {stage.label}
                  </div>
                  <div className="text-2xl font-bold text-white text-center mb-1.5">
                    {stage.value}
                  </div>
                  <div className="text-xs text-white/80 text-center font-medium h-4">
                    {index > 0 && `${Math.round((parseInt(String(stage.value).replace(/,/g, '')) / parseInt(String(stages[0].value).replace(/,/g, ''))) * 100)}% of total`}
                  </div>
                </div>
              </div>
              {index < stages.length - 1 && (
                <div className="flex items-center justify-center px-3">
                  <ChevronRight size={26} className="text-teal-600 flex-shrink-0" strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

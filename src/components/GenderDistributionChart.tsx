import { UsersRound } from 'lucide-react';

interface GenderDistributionChartProps {
  malePercentage?: number;
  femalePercentage?: number;
}

export default function GenderDistributionChart({
  malePercentage = 62,
  femalePercentage = 38
}: GenderDistributionChartProps) {
  const radius = 36;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;

  const maleArcLength = (malePercentage / 100) * circumference;
  const femaleArcLength = (femalePercentage / 100) * circumference;
  const totalArcLength = maleArcLength + femaleArcLength;

  const maleOffset = 0;
  const femaleOffset = -maleArcLength;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-5 border border-slate-200">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-sm text-slate-600 mb-1">Employee Distribution by Gender</div>
        </div>
      </div>

      <div className="h-12 flex items-center justify-center mb-2">
        <div className="relative" style={{ width: 96, height: 96 }}>
          <svg width={96} height={96} className="transform -rotate-90">
            <circle
              cx={48}
              cy={48}
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={48}
              cy={48}
              r={radius}
              fill="none"
              stroke="#0d9488"
              strokeWidth={strokeWidth}
              strokeDasharray={`${maleArcLength} ${circumference}`}
              strokeDashoffset={maleOffset}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
            <circle
              cx={48}
              cy={48}
              r={radius}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={strokeWidth}
              strokeDasharray={`${femaleArcLength} ${circumference}`}
              strokeDashoffset={femaleOffset}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <UsersRound size={24} className="text-slate-600" strokeWidth={2} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-teal-600"></div>
          <span className="text-xs text-slate-600">
            <span className="font-semibold">Male</span> {malePercentage}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-xs text-slate-600">
            <span className="font-semibold">Female</span> {femalePercentage}%
          </span>
        </div>
      </div>
    </div>
  );
}

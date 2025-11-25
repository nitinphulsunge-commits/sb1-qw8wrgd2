import { ArrowRight } from 'lucide-react';
import VerticalBarChart from './VerticalBarChart';
import DonutChart from './DonutChart';

interface HiringDashboardProps {
  onBack: () => void;
}

function HiringDashboard({ onBack }: HiringDashboardProps) {
  const monthlyHiresData = [
    { month: 'Jan', applied: 320, hired: 45 },
    { month: 'Feb', applied: 385, hired: 52 },
    { month: 'Mar', applied: 410, hired: 48 },
    { month: 'Apr', applied: 395, hired: 55 },
    { month: 'May', applied: 425, hired: 61 },
    { month: 'Jun', applied: 450, hired: 58 },
    { month: 'Jul', applied: 420, hired: 53 },
    { month: 'Aug', applied: 440, hired: 59 },
    { month: 'Sep', applied: 465, hired: 64 },
    { month: 'Oct', applied: 480, hired: 67 },
    { month: 'Nov', applied: 495, hired: 71 },
    { month: 'Dec', applied: 510, hired: 75 }
  ];

  const topPositionsData = [
    { label: 'Service', value: 45 },
    { label: 'Operations', value: 38 },
    { label: 'Sales', value: 35 },
    { label: 'IT', value: 32 },
    { label: 'Finance', value: 28 },
    { label: 'HR', value: 25 },
    { label: 'Marketing', value: 22 }
  ];

  const hiresByGradeData = [
    { grade: 'G1 – Entry Level / Support Staff', closed: 122 },
    { grade: 'G2 – Junior / Associate', closed: 105 },
    { grade: 'G3 – Mid-Level Professional', closed: 108 },
    { grade: 'G4 – Senior Professional / Lead', closed: 108 },
    { grade: 'G5 – Manager / Assistant Manager', closed: 84 },
    { grade: 'G6 – Senior Manager / Head', closed: 65 },
    { grade: 'G7 – Director / Functional Head', closed: 48 },
    { grade: 'G8 – Executive / Leadership', closed: 30 }
  ];

  const avgTimeToHireData = [
    { label: 'Finance', value: 42, targetDays: 45 },
    { label: 'HR', value: 38, targetDays: 40 },
    { label: 'IT', value: 52, targetDays: 50 },
    { label: 'Operations', value: 36, targetDays: 40 },
    { label: 'Sales', value: 40, targetDays: 42 },
    { label: 'Service', value: 32, targetDays: 35 },
    { label: 'Legal', value: 50, targetDays: 48 }
  ];

  const maxApplied = Math.max(...monthlyHiresData.map(d => d.applied));
  const maxHired = Math.max(...monthlyHiresData.map(d => d.hired));
  const chartMax = Math.max(maxApplied, maxHired);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
      <div className="max-w-[2000px] mx-auto px-4 py-4">
        <div className="mb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors mb-3 group"
          >
            <span className="font-medium">Back to Dashboard</span>
            <ArrowRight
              size={20}
              className="transform group-hover:translate-x-1 transition-transform"
            />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">
              Hiring Dashboard
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Monitor hiring trends, top positions, and performance metrics
            </p>
          </div>

          <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 mt-3 rounded-full mr-auto"></div>
        </div>

        <div className="space-y-3">
          {/* First row: Two columns */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Monthly Hires Trend (Applied vs Hired)
                </h2>
              </div>
              <div className="py-6 px-8 flex-1 flex items-center justify-center">
                <svg viewBox="0 0 800 240" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="appliedGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.05" />
                    </linearGradient>
                    <linearGradient id="hiredGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>

                  {/* Grid lines */}
                  {[0, 1, 2, 3, 4].map((i) => {
                    const y = 30 + (180 - (i * 180) / 4);
                    return (
                      <g key={i}>
                        <line
                          x1="60"
                          y1={y}
                          x2="780"
                          y2={y}
                          stroke="#e2e8f0"
                          strokeWidth="1"
                          strokeDasharray="4,4"
                        />
                        <text
                          x="50"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="11"
                          fill="#64748b"
                          fontFamily="system-ui"
                        >
                          {Math.round((chartMax * i) / 4)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Applied line and area */}
                  <path
                    d={`M ${monthlyHiresData.map((d, i) => {
                      const x = 780 - (i * 720) / (monthlyHiresData.length - 1);
                      const y = 30 + (180 - (d.applied / chartMax) * 180);
                      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                    }).join(' ')} L 60,210 L 780,210 Z`}
                    fill="url(#appliedGradient)"
                  />
                  <path
                    d={monthlyHiresData.map((d, i) => {
                      const x = 780 - (i * 720) / (monthlyHiresData.length - 1);
                      const y = 30 + (180 - (d.applied / chartMax) * 180);
                      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="2.5"
                  />

                  {/* Hired line and area */}
                  <path
                    d={`M ${monthlyHiresData.map((d, i) => {
                      const x = 780 - (i * 720) / (monthlyHiresData.length - 1);
                      const y = 30 + (180 - (d.hired / chartMax) * 180);
                      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                    }).join(' ')} L 60,210 L 780,210 Z`}
                    fill="url(#hiredGradient)"
                  />
                  <path
                    d={monthlyHiresData.map((d, i) => {
                      const x = 780 - (i * 720) / (monthlyHiresData.length - 1);
                      const y = 30 + (180 - (d.hired / chartMax) * 180);
                      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="2.5"
                  />

                  {/* Data points */}
                  {monthlyHiresData.map((d, i) => {
                    const x = 780 - (i * 720) / (monthlyHiresData.length - 1);
                    const yApplied = 30 + (180 - (d.applied / chartMax) * 180);
                    const yHired = 30 + (180 - (d.hired / chartMax) * 180);
                    return (
                      <g key={i}>
                        <circle cx={x} cy={yApplied} r="3.5" fill="#0ea5e9" />
                        <circle cx={x} cy={yHired} r="3.5" fill="#14b8a6" />
                        <text
                          x={x}
                          y="230"
                          textAnchor="middle"
                          fontSize="11"
                          fill="#64748b"
                          fontFamily="system-ui"
                        >
                          {d.month}
                        </text>
                      </g>
                    );
                  })}

                  {/* Legend */}
                  <g transform="translate(650, 8)">
                    <text x="0" y="10" fontSize="11" fill="#64748b" fontFamily="system-ui" textAnchor="end">Hired</text>
                    <rect x="5" y="0" width="12" height="12" fill="#14b8a6" rx="2" />

                    <text x="90" y="10" fontSize="11" fill="#64748b" fontFamily="system-ui" textAnchor="end">Applied</text>
                    <rect x="95" y="0" width="12" height="12" fill="#0ea5e9" rx="2" />
                  </g>
                </svg>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Hires by Grade / Job Level
                </h2>
              </div>
              <div className="p-4 flex-1 flex items-center">
                <div className="space-y-3 w-full">
                  {hiresByGradeData.map((item, index) => {
                    const maxValue = Math.max(...hiresByGradeData.map(d => d.closed));
                    const closedWidth = (item.closed / maxValue) * 100;

                    return (
                      <div key={index} className="flex items-center gap-2 flex-row-reverse">
                        <div className="w-64 text-xs text-slate-700 font-medium truncate">
                          {item.grade}
                        </div>
                        <div className="flex-1 flex items-center justify-end">
                          <div className="flex gap-0.5 items-center flex-1">
                            <div
                              className="h-6 hover:opacity-90 transition-opacity flex items-center justify-center border border-slate-200 rounded-none"
                              style={{ width: `${closedWidth}%`, backgroundColor: '#3D537E' }}
                            >
                              {item.closed > 0 && (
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
              </div>
            </div>
          </div>

          {/* Second row: Three columns */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Top Positions Hired
                </h2>
              </div>
              <div className="py-6 px-8 flex-1 flex items-center justify-center">
                <div className="space-y-3 w-full">
                  {/* Empty space to match Target label height */}
                  <div className="text-center">
                    <div className="text-[10px] text-transparent font-medium">.</div>
                  </div>

                  {/* Bars container */}
                  <div className="flex justify-center gap-6 flex-row-reverse">
                    {[...topPositionsData].reverse().map((item, index) => {
                      const maxValue = Math.max(...topPositionsData.map(d => d.value));
                      const height = (item.value / maxValue) * 100;

                      return (
                        <div key={index} className="flex flex-col items-center" style={{ width: '50px' }}>
                          {/* Empty space to match target value height */}
                          <div className="text-xs font-semibold text-transparent text-center mb-3">-</div>

                          {/* Bar container with fixed height */}
                          <div className="relative flex items-end justify-center w-full" style={{ height: '240px' }}>
                            <div
                              className="w-full hover:opacity-90 transition-all duration-300 flex items-center justify-center rounded-none"
                              style={{
                                height: `${height}%`,
                                backgroundColor: '#3D537E'
                              }}
                            >
                              <span className="text-xs font-medium text-white">
                                {item.value}
                              </span>
                            </div>
                          </div>

                          {/* Label at bottom */}
                          <div className="text-xs font-medium text-slate-700 text-center leading-tight mt-1.5 w-full">
                            {item.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Avg Time to Hire (time in days)
                </h2>
              </div>
              <div className="py-6 px-12 flex-1 flex items-center justify-center">
                <VerticalBarChart data={avgTimeToHireData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Probation Status
                </h2>
              </div>
              <div className="p-3 pt-8 flex-1 flex items-center justify-center">
                <DonutChart
                  data={[
                    { label: 'Completed', value: 119, color: '#00BFA6' },
                    { label: 'Active', value: 24, color: '#0ea5e9' }
                  ]}
                  centerText="83%"
                  subtitle="119 completed probation"
                />
              </div>
            </div>
          </div>

          {/* Hiring Details Table */}
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
              <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                Hiring Details
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Position Title</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Department</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Grade</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Open Date</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Hires</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Emirati Hires</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Shortlisted</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Conversion %</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Avg Days to Hire</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Probation Status</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Evaluation Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { title: 'Customer Service Officer', dept: 'Customer Service', grade: 'G1', openDate: '01-Mar-2025', hires: 8, emiratiHires: 5, shortlisted: 89, conversion: '9%', days: 32, probation: 'Active', evaluation: 'Exceeds Expectations' },
                    { title: 'Operations Supervisor', dept: 'Operations', grade: 'G4', openDate: '12-Jan-2025', hires: 6, emiratiHires: 4, shortlisted: 62, conversion: '10%', days: 36, probation: 'Completed', evaluation: 'Meets Expectations' },
                    { title: 'Sales Executive', dept: 'Sales & Marketing', grade: 'G2', openDate: '15-Feb-2025', hires: 7, emiratiHires: 3, shortlisted: 68, conversion: '10%', days: 40, probation: 'Active', evaluation: 'Exceeds Expectations' },
                    { title: 'IT Support Engineer', dept: 'IT & Digital', grade: 'G2', openDate: '08-Mar-2025', hires: 5, emiratiHires: 2, shortlisted: 76, conversion: '7%', days: 52, probation: 'Active', evaluation: 'Meets Expectations' },
                    { title: 'Finance Analyst', dept: 'Finance & Accounts', grade: 'G3', openDate: '05-Feb-2025', hires: 4, emiratiHires: 3, shortlisted: 55, conversion: '7%', days: 42, probation: 'Completed', evaluation: 'Exceeds Expectations' },
                    { title: 'HR Coordinator', dept: 'Human Resources', grade: 'G2', openDate: '10-Jan-2025', hires: 5, emiratiHires: 4, shortlisted: 48, conversion: '10%', days: 38, probation: 'Completed', evaluation: 'Meets Expectations' },
                    { title: 'Marketing Specialist', dept: 'Sales & Marketing', grade: 'G3', openDate: '15-Feb-2025', hires: 4, emiratiHires: 2, shortlisted: 43, conversion: '9%', days: 44, probation: 'Active', evaluation: 'Meets Expectations' },
                    { title: 'Procurement Officer', dept: 'Procurement', grade: 'G3', openDate: '22-Feb-2025', hires: 3, emiratiHires: 2, shortlisted: 38, conversion: '8%', days: 38, probation: 'Active', evaluation: 'Exceeds Expectations' },
                    { title: 'Legal Assistant', dept: 'Legal & Compliance', grade: 'G2', openDate: '10-Jan-2025', hires: 3, emiratiHires: 2, shortlisted: 35, conversion: '9%', days: 50, probation: 'Completed', evaluation: 'Meets Expectations' },
                    { title: 'Admin Executive', dept: 'Administration', grade: 'G1', openDate: '25-Jan-2025', hires: 4, emiratiHires: 3, shortlisted: 32, conversion: '13%', days: 28, probation: 'Completed', evaluation: 'Exceeds Expectations' },
                    { title: 'Data Analyst', dept: 'IT & Digital', grade: 'G3', openDate: '15-Feb-2025', hires: 2, emiratiHires: 1, shortlisted: 28, conversion: '7%', days: 55, probation: 'Active', evaluation: 'Meets Expectations' },
                    { title: 'Strategy Consultant', dept: 'R&D / Strategy', grade: 'G5', openDate: '15-Feb-2025', hires: 2, emiratiHires: 1, shortlisted: 24, conversion: '8%', days: 58, probation: 'Active', evaluation: 'Under Review' }
                  ].map((row, index) => (
                    <tr key={index} className={`hover:bg-slate-100/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                      <td className="px-4 py-3 text-sm text-slate-900 font-medium">{row.title}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.dept}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.grade}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.openDate}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.hires}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.emiratiHires}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center">{row.shortlisted}</td>
                      <td className="px-4 py-3 text-sm text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          parseInt(row.conversion) >= 10
                            ? 'bg-green-100 text-green-800'
                            : parseInt(row.conversion) >= 8
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {row.conversion}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center">
                        <span className={`font-medium ${
                          row.days <= 35 ? 'text-green-600' : row.days <= 45 ? 'text-blue-600' : 'text-amber-600'
                        }`}>
                          {row.days} days
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          row.probation === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {row.probation}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          row.evaluation === 'Exceeds Expectations'
                            ? 'bg-green-100 text-green-800'
                            : row.evaluation === 'Meets Expectations'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-800'
                        }`}>
                          {row.evaluation}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HiringDashboard;

import { ArrowRight } from 'lucide-react';
import LineChart from './LineChart';
import HorizontalBarChart from './HorizontalBarChart';
import DonutChart from './DonutChart';

interface TurnoverDashboardProps {
  onBack: () => void;
}

function TurnoverDashboard({ onBack }: TurnoverDashboardProps) {
  const resignationByYearData = [
    { month: 'Jan', applied: 45, shortlisted: 38 },
    { month: 'Feb', applied: 52, shortlisted: 45 },
    { month: 'Mar', applied: 48, shortlisted: 42 },
    { month: 'Apr', applied: 55, shortlisted: 48 },
    { month: 'May', applied: 61, shortlisted: 52 },
    { month: 'Jun', applied: 58, shortlisted: 50 },
    { month: 'Jul', applied: 53, shortlisted: 46 },
    { month: 'Aug', applied: 59, shortlisted: 51 },
    { month: 'Sep', applied: 64, shortlisted: 55 },
    { month: 'Oct', applied: 67, shortlisted: 58 }
  ];

  const resignationsByDepartmentData = [
    { grade: 'Operations', open: 95, closed: 50 },
    { grade: 'IT & Digital', open: 78, closed: 50 },
    { grade: 'Sales & Marketing', open: 72, closed: 40 },
    { grade: 'Customer Service', open: 58, closed: 40 },
    { grade: 'Finance & Accounts', open: 52, closed: 35 },
    { grade: 'Human Resources', open: 46, closed: 30 },
    { grade: 'Procurement', open: 40, closed: 25 },
    { grade: 'Legal & Compliance', open: 34, closed: 20 },
    { grade: 'Administration', open: 28, closed: 15 },
    { grade: 'R&D / Strategy', open: 20, closed: 12 }
  ];

  const resignationsBySectorData = [
    { grade: 'Technology', open: 198, closed: 0 },
    { grade: 'Finance', open: 176, closed: 0 },
    { grade: 'Healthcare', open: 154, closed: 0 },
    { grade: 'Retail', open: 142, closed: 0 },
    { grade: 'Manufacturing', open: 128, closed: 0 },
    { grade: 'Education', open: 115, closed: 0 },
    { grade: 'Hospitality', open: 98, closed: 0 },
    { grade: 'Logistics', open: 87, closed: 0 }
  ];

  const resignationsByEntityData = [
    { grade: 'Entity A', open: 245, closed: 0 },
    { grade: 'Entity B', open: 198, closed: 0 },
    { grade: 'Entity C', open: 176, closed: 0 },
    { grade: 'Entity D', open: 154, closed: 0 },
    { grade: 'Entity E', open: 132, closed: 0 },
    { grade: 'Entity F', open: 115, closed: 0 },
    { grade: 'Entity G', open: 98, closed: 0 }
  ];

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
              Turnover Dashboard
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Understand attrition patterns and retention insights
            </p>
          </div>

          <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 mt-3 rounded-full mr-auto"></div>
        </div>

        <div className="space-y-3">
          {/* Row 1: 2 Charts - Resignation Rate & Most Resignations */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Resignation Rate by Year
                </h2>
              </div>
              <div className="p-6">
                <LineChart data={resignationByYearData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Most Resignations
                </h2>
                <select className="text-xs bg-white border border-slate-300 rounded px-2 py-1 text-slate-700 font-medium">
                  <option value="department">By Department</option>
                  <option value="sector">By Sector</option>
                  <option value="entity">By Entity</option>
                </select>
              </div>
              <div className="p-3">
                <HorizontalBarChart data={resignationsByDepartmentData} />
              </div>
            </div>
          </div>

          {/* Row 2: Single wide Demographic-Based Attrition Report */}
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
              <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                Demographic-Based Attrition Report
              </h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-4 gap-6">
                <div className="flex flex-col items-center">
                  <div className="text-xs text-slate-600 font-medium mb-2">By PMO</div>
                  <DonutChart
                    data={[
                      { label: 'PMO A', value: 145, color: '#0ea5e9' },
                      { label: 'PMO B', value: 132, color: '#14b8a6' },
                      { label: 'PMO C', value: 98, color: '#64748B' }
                    ]}
                    centerText="375"
                    subtitle="Total"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-xs text-slate-600 font-medium mb-2">By Gender</div>
                  <DonutChart
                    data={[
                      { label: 'Male', value: 225, color: '#3D537E' },
                      { label: 'Female', value: 150, color: '#00BFA6' }
                    ]}
                    centerText="60%"
                    subtitle="Male"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-xs text-slate-600 font-medium mb-2">By Nationality</div>
                  <DonutChart
                    data={[
                      { label: 'Emirati', value: 98, color: '#00BFA6' },
                      { label: 'Non-Emirati', value: 277, color: '#64748B' }
                    ]}
                    centerText="26%"
                    subtitle="Emirati"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-xs text-slate-600 font-medium mb-2">By Youth</div>
                  <DonutChart
                    data={[
                      { label: 'Youth', value: 187, color: '#0ea5e9' },
                      { label: 'Non-Youth', value: 188, color: '#64748B' }
                    ]}
                    centerText="50%"
                    subtitle="Under 30"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Attrition by Employee Tenure (Pie) and Positions Under Notice Period (Table) */}
          <div className="grid grid-cols-2 gap-3">
            {/* Attrition by Employee Tenure - Pie Chart with KPI Cards */}
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Attrition by Employee Tenure
                </h2>
              </div>
              <div className="p-6">
                <div className="flex flex-col items-center gap-6">
                  {/* Pie Chart */}
                  <div className="relative">
                    <svg width="240" height="240" viewBox="0 0 200 200" className="transform -rotate-90">
                      <circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="28"
                      />
                      {(() => {
                        const tenureData = [
                          { label: '0-1 Year', value: 120, color: '#ef4444' },
                          { label: '1-2 Years', value: 90, color: '#f97316' },
                          { label: '2-3 Years', value: 68, color: '#f59e0b' },
                          { label: '3-5 Years', value: 52, color: '#14b8a6' },
                          { label: '5-10 Years', value: 30, color: '#0ea5e9' },
                          { label: '10+ Years', value: 15, color: '#3b82f6' }
                        ];
                        const total = tenureData.reduce((sum, item) => sum + item.value, 0);
                        let currentAngle = -90;
                        const radius = 80;

                        const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
                          const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
                          return {
                            x: centerX + (radius * Math.cos(angleInRadians)),
                            y: centerY + (radius * Math.sin(angleInRadians))
                          };
                        };

                        const createArc = (startAngle: number, endAngle: number) => {
                          const start = polarToCartesian(100, 100, radius, endAngle);
                          const end = polarToCartesian(100, 100, radius, startAngle);
                          const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
                          return [
                            'M', start.x, start.y,
                            'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y
                          ].join(' ');
                        };

                        return (
                          <>
                            {tenureData.map((item, index) => {
                              const percentage = (item.value / total) * 100;
                              const angle = (percentage / 100) * 360;
                              const arcPath = createArc(currentAngle, currentAngle + angle);

                              const midAngle = currentAngle + angle / 2;
                              const labelRadius = radius + 45;
                              const labelPos = polarToCartesian(100, 100, labelRadius, midAngle);

                              currentAngle += angle;

                              return (
                                <path
                                  key={index}
                                  d={arcPath}
                                  fill="none"
                                  stroke={item.color}
                                  strokeWidth="28"
                                  className="transition-all duration-300 hover:opacity-80"
                                />
                              );
                            })}
                          </>
                        );
                      })()}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-3xl font-semibold text-slate-900">375</div>
                      <div className="text-xs text-slate-600 font-medium">Total Resignations</div>
                    </div>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-6 gap-3 w-full">
                    {[
                      { range: '0-1 Year', count: 120, percentage: 32, color: '#ef4444' },
                      { range: '1-2 Years', count: 90, percentage: 24, color: '#f97316' },
                      { range: '2-3 Years', count: 68, percentage: 18, color: '#f59e0b' },
                      { range: '3-5 Years', count: 52, percentage: 14, color: '#14b8a6' },
                      { range: '5-10 Years', count: 30, percentage: 8, color: '#0ea5e9' },
                      { range: '10+ Years', count: 15, percentage: 4, color: '#3b82f6' }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-white border-2 rounded-lg p-3 hover:shadow-md transition-shadow"
                        style={{ borderColor: item.color }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-[10px] text-slate-600 font-medium uppercase">{item.range}</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-900">{item.count}</div>
                        <div className="text-xs text-slate-600 font-medium">{item.percentage}% of total</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Positions Under Notice Period - Grid Table */}
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Positions Under Notice Period
                </h2>
              </div>
              <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
                <table className="w-full">
                  <thead className="bg-slate-100 border-b border-slate-200 sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Employee Name</th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Position</th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Department</th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Last Working Day</th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Tenure</th>
                      <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-800 uppercase tracking-wider">Nationality</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {[
                      { name: 'Ahmed Al Mansouri', position: 'Senior Operations Manager', dept: 'Operations', lastDay: '31-Oct-2025', tenure: '6.2 yrs', nationality: 'Emirati' },
                      { name: 'Sarah Thompson', position: 'IT Security Specialist', dept: 'IT & Digital', lastDay: '04-Nov-2025', tenure: '3.8 yrs', nationality: 'Non-Emirati' },
                      { name: 'Mohammed Khalifa', position: 'Sales Executive', dept: 'Sales & Marketing', lastDay: '22-Oct-2025', tenure: '1.5 yrs', nationality: 'Emirati' },
                      { name: 'Priya Sharma', position: 'Customer Service Lead', dept: 'Customer Service', lastDay: '09-Nov-2025', tenure: '4.1 yrs', nationality: 'Non-Emirati' },
                      { name: 'Fatima Al Zaabi', position: 'Finance Analyst', dept: 'Finance & Accounts', lastDay: '11-Nov-2025', tenure: '2.9 yrs', nationality: 'Emirati' },
                      { name: 'David Miller', position: 'HR Coordinator', dept: 'Human Resources', lastDay: '29-Oct-2025', tenure: '1.2 yrs', nationality: 'Non-Emirati' },
                      { name: 'Aisha Abdullah', position: 'Marketing Manager', dept: 'Sales & Marketing', lastDay: '17-Nov-2025', tenure: '5.3 yrs', nationality: 'Emirati' },
                      { name: 'John Peterson', position: 'Procurement Officer', dept: 'Procurement', lastDay: '19-Nov-2025', tenure: '3.4 yrs', nationality: 'Non-Emirati' },
                      { name: 'Mariam Hassan', position: 'Legal Assistant', dept: 'Legal & Compliance', lastDay: '05-Nov-2025', tenure: '0.9 yrs', nationality: 'Emirati' },
                      { name: 'Robert Chen', position: 'Data Analyst', dept: 'IT & Digital', lastDay: '24-Nov-2025', tenure: '2.1 yrs', nationality: 'Non-Emirati' }
                    ].map((row, index) => (
                      <tr key={index} className={`hover:bg-slate-100/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                        <td className="px-3 py-2 text-xs text-slate-900 font-medium">{row.name}</td>
                        <td className="px-3 py-2 text-xs text-slate-700">{row.position}</td>
                        <td className="px-3 py-2 text-xs text-slate-700">{row.dept}</td>
                        <td className="px-3 py-2 text-xs text-slate-700">{row.lastDay}</td>
                        <td className="px-3 py-2 text-xs text-slate-700 text-center font-medium">{row.tenure}</td>
                        <td className="px-3 py-2 text-xs text-center">
                          <span className={`inline-flex px-2 py-1 rounded-full text-[10px] font-semibold ${
                            row.nationality === 'Emirati'
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-slate-100 text-slate-800'
                          }`}>
                            {row.nationality}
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
    </div>
  );
}

export default TurnoverDashboard;

import { ArrowRight } from 'lucide-react';
import HorizontalBarChart from './HorizontalBarChart';
import DonutChart from './DonutChart';
import TopVacanciesChart from './TopVacanciesChart';
import LineChart from './LineChart';

interface SourcingProps {
  onBack: () => void;
}

function Sourcing({ onBack }: SourcingProps) {
  const entityApplicantsData = [
    { grade: 'Operations', open: 245, closed: 0 },
    { grade: 'IT & Digital', open: 198, closed: 0 },
    { grade: 'Sales & Marketing', open: 156, closed: 0 },
    { grade: 'Customer Service', open: 142, closed: 0 },
    { grade: 'Finance & Accounts', open: 128, closed: 0 },
    { grade: 'Human Resources', open: 95, closed: 0 },
    { grade: 'Procurement', open: 87, closed: 0 },
    { grade: 'Legal & Compliance', open: 76, closed: 0 },
    { grade: 'Administration', open: 65, closed: 0 },
    { grade: 'R&D / Strategy', open: 53, closed: 0 }
  ];

  const topVacanciesData = [
    { label: 'Customer Service Officer', value: 89 },
    { label: 'IT Support Engineer', value: 76 },
    { label: 'Sales Executive', value: 68 },
    { label: 'Operations Supervisor', value: 62 },
    { label: 'Finance Analyst', value: 55 },
    { label: 'HR Coordinator', value: 48 },
    { label: 'Marketing Specialist', value: 43 }
  ];

  const monthlyTrendData = [
    { month: 'Jan', applied: 200, shortlisted: 60 },
    { month: 'Feb', applied: 220, shortlisted: 70 },
    { month: 'Mar', applied: 240, shortlisted: 85 },
    { month: 'Apr', applied: 250, shortlisted: 95 },
    { month: 'May', applied: 265, shortlisted: 100 },
    { month: 'Jun', applied: 255, shortlisted: 98 },
    { month: 'Jul', applied: 240, shortlisted: 92 },
    { month: 'Aug', applied: 230, shortlisted: 88 },
    { month: 'Sep', applied: 245, shortlisted: 95 },
    { month: 'Oct', applied: 300, shortlisted: 110 }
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
              Sourcing
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Monitor candidate pipeline and sourcing channels
            </p>
          </div>

          <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 mt-3 rounded-full mr-auto"></div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Applicants by Entity / Department
                </h2>
              </div>
              <div className="p-3">
                <HorizontalBarChart data={entityApplicantsData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Top Vacancies by Applications Received
                </h2>
              </div>
              <div className="p-3 pt-6" style={{ marginTop: '50px' }}>
                <TopVacanciesChart data={topVacanciesData} showTarget={false} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Applicants by Nationality
                </h2>
              </div>
              <div className="p-3 pt-8 min-h-[200px] flex items-center justify-center">
                <DonutChart
                  data={[
                    { label: 'Emirati', value: 523, color: '#00BFA6' },
                    { label: 'Non-Emirati', value: 722, color: '#64748B' }
                  ]}
                  centerText="42%"
                  subtitle="523 Emirati applicants"
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Applicants Applied for Multiple Vacancies
                </h2>
              </div>
              <div className="p-3 pt-8 min-h-[200px] flex items-center justify-center">
                <DonutChart
                  data={[
                    { label: 'Single Application', value: 745, color: '#3D537E' },
                    { label: 'Multiple Applications', value: 147, color: '#00BFA6' }
                  ]}
                  centerText="16%"
                  subtitle="147 applied to multiple roles"
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Monthly Sourcing Trend — Applied vs Shortlisted
                </h2>
              </div>
              <div className="p-6">
                <LineChart data={monthlyTrendData} />
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
              <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                Detailed Sourcing Data
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Vacancy Title</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Department</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Applications</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Emirati Applicants</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Shortlisted</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Conversion %</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Avg. Days to Shortlist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { title: 'Customer Service Officer', dept: 'Customer Service', applied: 245, shortlisted: 89, apps: 89, emirati: 42, conversion: '31%', days: 8 },
                    { title: 'IT Support Engineer', dept: 'IT & Digital', applied: 198, shortlisted: 76, apps: 76, emirati: 25, conversion: '29%', days: 12 },
                    { title: 'Sales Executive', dept: 'Sales & Marketing', applied: 187, shortlisted: 68, apps: 68, emirati: 31, conversion: '35%', days: 6 },
                    { title: 'Operations Supervisor', dept: 'Operations', applied: 165, shortlisted: 62, apps: 62, emirati: 28, conversion: '31%', days: 10 },
                    { title: 'Finance Analyst', dept: 'Finance & Accounts', applied: 143, shortlisted: 55, apps: 55, emirati: 35, conversion: '38%', days: 7 },
                    { title: 'HR Coordinator', dept: 'Human Resources', applied: 128, shortlisted: 48, apps: 48, emirati: 22, conversion: '31%', days: 9 },
                    { title: 'Marketing Specialist', dept: 'Sales & Marketing', applied: 112, shortlisted: 43, apps: 43, emirati: 18, conversion: '28%', days: 11 },
                    { title: 'Procurement Officer', dept: 'Procurement', applied: 98, shortlisted: 38, apps: 38, emirati: 19, conversion: '37%', days: 8 },
                    { title: 'Legal Assistant', dept: 'Legal & Compliance', applied: 87, shortlisted: 35, apps: 35, emirati: 21, conversion: '31%', days: 13 },
                    { title: 'Admin Executive', dept: 'Administration', applied: 76, shortlisted: 32, apps: 32, emirati: 17, conversion: '31%', days: 7 },
                    { title: 'Data Analyst', dept: 'IT & Digital', applied: 65, shortlisted: 28, apps: 28, emirati: 9, conversion: '29%', days: 15 },
                    { title: 'Strategy Consultant', dept: 'R&D / Strategy', applied: 54, shortlisted: 24, apps: 24, emirati: 12, conversion: '25%', days: 18 }
                  ].map((row, index) => (
                    <tr key={index} className={`hover:bg-slate-100/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                      <td className="px-4 py-3 text-sm text-slate-900 font-medium">{row.title}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.dept}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.apps}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center">{row.emirati}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.shortlisted}</td>
                      <td className="px-4 py-3 text-sm text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          parseInt(row.conversion) >= 35
                            ? 'bg-green-100 text-green-800'
                            : parseInt(row.conversion) >= 30
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {row.conversion}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center">
                        <span className={`font-medium ${
                          row.days <= 8 ? 'text-green-600' : row.days <= 12 ? 'text-blue-600' : 'text-amber-600'
                        }`}>
                          {row.days} days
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

export default Sourcing;

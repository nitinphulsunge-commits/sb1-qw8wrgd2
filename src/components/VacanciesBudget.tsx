import { ArrowRight } from 'lucide-react';
import VerticalStackedBarChart from './VerticalStackedBarChart';
import HorizontalBarChart from './HorizontalBarChart';
import VerticalBarChart from './VerticalBarChart';
import DonutChart from './DonutChart';

interface VacanciesBudgetProps {
  onBack: () => void;
}

function VacanciesBudget({ onBack }: VacanciesBudgetProps) {
  const entityData = [
    { entity: 'Finance & Accounts', open: 35, closed: 72 },
    { entity: 'Human Resources', open: 25, closed: 45 },
    { entity: 'IT & Digital', open: 60, closed: 95 },
    { entity: 'Operations', open: 90, closed: 158 },
    { entity: 'Sales & Marketing', open: 55, closed: 92 },
    { entity: 'Customer Service', open: 50, closed: 94 },
    { entity: 'Procurement', open: 32, closed: 56 },
    { entity: 'Legal & Compliance', open: 28, closed: 33 },
    { entity: 'Administration', open: 30, closed: 47 },
    { entity: 'R&D / Strategy', open: 40, closed: 58 },
    { entity: 'Facilities & Maint.', open: 22, closed: 45 }
  ];

  const gradeData = [
    { grade: 'G1 – Entry Level / Support Staff', open: 28, closed: 122 },
    { grade: 'G2 – Junior / Associate', open: 35, closed: 105 },
    { grade: 'G3 – Mid-Level Professional', open: 42, closed: 108 },
    { grade: 'G4 – Senior Professional / Lead', open: 32, closed: 108 },
    { grade: 'G5 – Manager / Assistant Manager', open: 26, closed: 84 },
    { grade: 'G6 – Senior Manager / Head', open: 20, closed: 65 },
    { grade: 'G7 – Director / Functional Head', open: 17, closed: 48 },
    { grade: 'G8 – Executive / Leadership', open: 10, closed: 30 }
  ];

  const avgTimeToCloseData = [
    { label: 'Finance', value: 36, targetDays: 30 },
    { label: 'HR', value: 32, targetDays: 35 },
    { label: 'IT', value: 45, targetDays: 40 },
    { label: 'Operations', value: 30, targetDays: 35 },
    { label: 'Sales', value: 34, targetDays: 30 },
    { label: 'Service', value: 25, targetDays: 28 },
    { label: 'Legal', value: 44, targetDays: 42 }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
      <div className="max-w-[2000px] mx-auto px-4 py-4">
        {/* Header with Back Button */}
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
              Vacancies & Budget
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Track open positions and recruitment budget allocation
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
                  Vacancy Status by Entity
                </h2>
              </div>
              <div className="py-6 px-12 flex-1 flex items-center justify-center">
                <VerticalStackedBarChart data={entityData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Vacancies by Grade / Job Level
                </h2>
              </div>
              <div className="p-4 flex-1 flex items-center">
                <HorizontalBarChart data={gradeData} />
              </div>
            </div>
          </div>

          {/* Second row: Three columns */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Avg Time to Close (time in days)
                </h2>
              </div>
              <div className="py-6 px-12 flex-1 flex items-center justify-center">
                <VerticalBarChart data={avgTimeToCloseData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Budget vs Non-Budget
                </h2>
              </div>
              <div className="p-3 pt-8 flex-1 flex items-center justify-center">
                <DonutChart
                  data={[
                    { label: 'With Budget', value: 697, color: '#00BFA6' },
                    { label: 'Without Budget', value: 123, color: '#FF6B6B' }
                  ]}
                  centerText="85%"
                  subtitle="697 of 820 positions"
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Emirati-Designated Roles
                </h2>
              </div>
              <div className="p-3 pt-8 flex-1 flex items-center justify-center">
                <DonutChart
                  data={[
                    { label: 'Held by Emiratis', value: 386, color: '#00BFA6' },
                    { label: 'Held by Expats', value: 34, color: '#FF6B6B' }
                  ]}
                  centerText="92%"
                  subtitle="386 of 420 positions"
                />
              </div>
            </div>
          </div>

          {/* Vacancy Details Table (Bottom Full Width) */}
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
              <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                Vacancy Details
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Position Title</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Entity / Department</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Grade</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Applied</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Shortlisted</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Open Date</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Closed Date</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Time to Close (Days)</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Budget Ref. No.</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Nationality (If Filled)</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { title: 'Finance Analyst', entity: 'Finance & Accounts', grade: 'G3', applied: 143, shortlisted: 55, openDate: '05-Feb-2025', closedDate: '10-Mar-2025', status: 'Closed', days: '34', budgetRef: 'BUD-FA-102', nationality: 'Emirati', remarks: 'Closed within target' },
                    { title: 'HR Executive', entity: 'Human Resources', grade: 'G2', applied: 128, shortlisted: 48, openDate: '10-Jan-2025', closedDate: '14-Feb-2025', status: 'Closed', days: '35', budgetRef: 'BUD-HR-114', nationality: 'Emirati', remarks: 'Completed on time' },
                    { title: 'IT Support Engineer', entity: 'IT & Digital', grade: 'G2', applied: 198, shortlisted: 76, openDate: '08-Mar-2025', closedDate: '25-Apr-2025', status: 'Closed', days: '48', budgetRef: 'BUD-IT-211', nationality: 'Expat', remarks: 'Delay due to skills' },
                    { title: 'Operations Supervisor', entity: 'Operations', grade: 'G4', applied: 165, shortlisted: 62, openDate: '12-Jan-2025', closedDate: '-', status: 'Open', days: '-', budgetRef: 'BUD-OP-305', nationality: '-', remarks: 'In progress' },
                    { title: 'Marketing Coordinator', entity: 'Sales & Marketing', grade: 'G2', applied: 112, shortlisted: 43, openDate: '15-Feb-2025', closedDate: '01-Apr-2025', status: 'Closed', days: '46', budgetRef: 'BUD-SM-118', nationality: 'Emirati', remarks: 'Filled late' },
                    { title: 'Customer Service Officer', entity: 'Customer Service', grade: 'G1', applied: 245, shortlisted: 89, openDate: '01-Mar-2025', closedDate: '-', status: 'Open', days: '-', budgetRef: 'BUD-CS-220', nationality: '-', remarks: 'Interviews ongoing' },
                    { title: 'Procurement Specialist', entity: 'Procurement', grade: 'G3', applied: 98, shortlisted: 38, openDate: '22-Feb-2025', closedDate: '01-Apr-2025', status: 'Closed', days: '39', budgetRef: 'BUD-PR-130', nationality: 'Expat', remarks: 'On target' },
                    { title: 'Legal Officer', entity: 'Legal & Compliance', grade: 'G4', applied: 87, shortlisted: 35, openDate: '10-Jan-2025', closedDate: '-', status: 'Open', days: '-', budgetRef: 'BUD-LC-142', nationality: '-', remarks: 'Pending shortlisting' },
                    { title: 'Admin Assistant', entity: 'Administration', grade: 'G1', applied: 76, shortlisted: 32, openDate: '25-Jan-2025', closedDate: '20-Feb-2025', status: 'Closed', days: '26', budgetRef: 'BUD-AD-111', nationality: 'Emirati', remarks: 'Closed fast' },
                    { title: 'Strategy Analyst', entity: 'R&D / Strategy', grade: 'G5', applied: 54, shortlisted: 24, openDate: '15-Feb-2025', closedDate: '-', status: 'Open', days: '-', budgetRef: 'NB-RD-099', nationality: '-', remarks: 'Non-budgeted role' },
                    { title: 'Facility Supervisor', entity: 'Facilities & Maintenance', grade: 'G3', applied: 91, shortlisted: 41, openDate: '05-Feb-2025', closedDate: '05-Mar-2025', status: 'Closed', days: '29', budgetRef: 'BUD-FM-212', nationality: 'Emirati', remarks: 'On schedule' },
                  ].map((row, index) => (
                    <tr key={index} className={`hover:bg-slate-100/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                      <td className="px-4 py-3 text-sm text-slate-900 font-medium">{row.title}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.entity}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.grade}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.applied}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center font-semibold">{row.shortlisted}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.openDate}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.closedDate}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          row.status === 'Closed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.days}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 font-mono">{row.budgetRef}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{row.nationality}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{row.remarks}</td>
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

export default VacanciesBudget;

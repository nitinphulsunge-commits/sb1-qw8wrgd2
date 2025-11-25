import { ArrowRight } from 'lucide-react';
import LineChart from './LineChart';
import HorizontalBarChart from './HorizontalBarChart';
import DonutChart from './DonutChart';
import VerticalBarChart from './VerticalBarChart';

interface EmployeeMovementsDashboardProps {
  onBack: () => void;
}

function EmployeeMovementsDashboard({ onBack }: EmployeeMovementsDashboardProps) {
  const internallyFilledPositionsData = [
    { month: 'Jan', applied: 8, shortlisted: 6 },
    { month: 'Feb', applied: 12, shortlisted: 9 },
    { month: 'Mar', applied: 10, shortlisted: 8 },
    { month: 'Apr', applied: 14, shortlisted: 11 },
    { month: 'May', applied: 11, shortlisted: 9 },
    { month: 'Jun', applied: 13, shortlisted: 10 },
    { month: 'Jul', applied: 9, shortlisted: 7 },
    { month: 'Aug', applied: 15, shortlisted: 12 },
    { month: 'Sep', applied: 12, shortlisted: 10 },
    { month: 'Oct', applied: 13, shortlisted: 11 }
  ];

  const promotionsByDepartmentData = [
    { grade: 'Operations', open: 42, closed: 0 },
    { grade: 'IT & Digital', open: 36, closed: 0 },
    { grade: 'Sales & Marketing', open: 28, closed: 0 },
    { grade: 'Finance & Accounts', open: 25, closed: 0 },
    { grade: 'Customer Service', open: 22, closed: 0 },
    { grade: 'Human Resources', open: 15, closed: 0 },
    { grade: 'Procurement', open: 11, closed: 0 },
    { grade: 'Legal & Compliance', open: 9, closed: 0 }
  ];

  const tenureBeforePromotionData = [
    { grade: 'Operations', open: 4.2, closed: 0 },
    { grade: 'IT & Digital', open: 3.8, closed: 0 },
    { grade: 'Sales & Marketing', open: 3.5, closed: 0 },
    { grade: 'Finance & Accounts', open: 4.0, closed: 0 },
    { grade: 'Customer Service', open: 3.0, closed: 0 },
    { grade: 'Human Resources', open: 4.5, closed: 0 },
    { grade: 'Procurement', open: 3.7, closed: 0 },
    { grade: 'Legal & Compliance', open: 4.8, closed: 0 }
  ];

  const internalTransfersData = [
    { grade: 'Operations', open: 30, closed: 0 },
    { grade: 'IT & Digital', open: 25, closed: 0 },
    { grade: 'Sales & Marketing', open: 20, closed: 0 },
    { grade: 'Finance & Accounts', open: 17, closed: 0 },
    { grade: 'Customer Service', open: 15, closed: 0 },
    { grade: 'Human Resources', open: 12, closed: 0 },
    { grade: 'Procurement', open: 10, closed: 0 },
    { grade: 'Legal & Compliance', open: 7, closed: 0 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-blue-50">
      <div className="max-w-[2000px] mx-auto px-4 py-4">
        <div className="mb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-sky-600 transition-colors mb-3 group"
          >
            <span className="font-medium">Back to Dashboard</span>
            <ArrowRight
              size={20}
              className="transform group-hover:translate-x-1 transition-transform"
            />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">
              Employee Movements & Promotions Dashboard
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Track internal transfers, promotions, and role transitions
            </p>
          </div>

          <div className="h-1 w-20 bg-gradient-to-r from-sky-500 to-blue-500 mt-3 rounded-full mr-auto"></div>
        </div>

        <div className="space-y-3">
          {/* Row 1: Internally Filled Positions & Annual Promotion Rate */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Number of Internally Filled Positions
                </h2>
              </div>
              <div className="p-6">
                <LineChart data={internallyFilledPositionsData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Annual Promotion Rate by Department
                </h2>
              </div>
              <div className="p-3 flex-1 flex items-center justify-center">
                <HorizontalBarChart data={promotionsByDepartmentData} />
              </div>
            </div>
          </div>

          {/* Row 2: Tenure Before Promotion + Leadership Programs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Average Tenure Before Promotion (years) — by Department
                </h2>
              </div>
              <div className="p-4 flex-1 flex items-center justify-center">
                <VerticalBarChart
                  data={tenureBeforePromotionData.map(item => ({
                    label: item.grade,
                    value: item.open
                  }))}
                  showTarget={false}
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Promotions Within Leadership Programs
                </h2>
              </div>
              <div className="p-6 flex-1 flex items-center gap-8">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="text-xs text-slate-600 font-medium mb-2">Total Promotions Split</div>
                  <DonutChart
                    data={[
                      { label: 'Via Programs', value: 42, color: '#0ea5e9' },
                      { label: 'Others', value: 178, color: '#94a3b8' }
                    ]}
                    centerText="42"
                    subtitle="Programs"
                  />
                </div>
                <div className="flex-1 overflow-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-right py-2 px-3 font-semibold text-slate-700">Program Name</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Promoted</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">In Progress</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Total</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Success Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Leadership Development Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">9</td>
                        <td className="text-center py-2 px-3 text-slate-600">3</td>
                        <td className="text-center py-2 px-3 text-slate-600">12</td>
                        <td className="text-center py-2 px-3 text-slate-600">75%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Emerging Leaders Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">7</td>
                        <td className="text-center py-2 px-3 text-slate-600">3</td>
                        <td className="text-center py-2 px-3 text-slate-600">10</td>
                        <td className="text-center py-2 px-3 text-slate-600">70%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Technical Excellence Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">6</td>
                        <td className="text-center py-2 px-3 text-slate-600">2</td>
                        <td className="text-center py-2 px-3 text-slate-600">8</td>
                        <td className="text-center py-2 px-3 text-slate-600">75%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Executive Track Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">2</td>
                        <td className="text-center py-2 px-3 text-slate-600">7</td>
                        <td className="text-center py-2 px-3 text-slate-600">71%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Women in Leadership Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">4</td>
                        <td className="text-center py-2 px-3 text-slate-600">2</td>
                        <td className="text-center py-2 px-3 text-slate-600">6</td>
                        <td className="text-center py-2 px-3 text-slate-600">67%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Manager Growth Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">6</td>
                        <td className="text-center py-2 px-3 text-slate-600">3</td>
                        <td className="text-center py-2 px-3 text-slate-600">9</td>
                        <td className="text-center py-2 px-3 text-slate-600">67%</td>
                      </tr>
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Future Leaders Program</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">2</td>
                        <td className="text-center py-2 px-3 text-slate-600">7</td>
                        <td className="text-center py-2 px-3 text-slate-600">71%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>

          {/* Row 3: Department Transfers + Women in Promotions */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Number of Internal Department Transfers (by dept)
                </h2>
              </div>
              <div className="p-3 flex-1 flex items-center justify-center">
                <HorizontalBarChart data={internalTransfersData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Percentage of Women in Promotions
                </h2>
              </div>
              <div className="p-6 flex-1 flex items-center gap-8">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="text-xs text-slate-600 font-medium mb-2">Overall Distribution</div>
                  <DonutChart
                    data={[
                      { label: 'Women', value: 18, color: '#ec4899' },
                      { label: 'Men', value: 24, color: '#64748B' }
                    ]}
                    centerText="43%"
                    subtitle="Women"
                  />
                </div>
                <div className="flex-1 overflow-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-right py-2 px-3 font-semibold text-slate-700">Category</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Total</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Women</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Men</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Women %</th>
                        <th className="text-center py-2 px-3 font-semibold text-slate-700">Men %</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Overall Promotions</td>
                        <td className="text-center py-2 px-3 text-slate-600">42</td>
                        <td className="text-center py-2 px-3 text-slate-600">18</td>
                        <td className="text-center py-2 px-3 text-slate-600">24</td>
                        <td className="text-center py-2 px-3 text-slate-600">43%</td>
                        <td className="text-center py-2 px-3 text-slate-600">57%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Leadership Roles</td>
                        <td className="text-center py-2 px-3 text-slate-600">15</td>
                        <td className="text-center py-2 px-3 text-slate-600">6</td>
                        <td className="text-center py-2 px-3 text-slate-600">9</td>
                        <td className="text-center py-2 px-3 text-slate-600">40%</td>
                        <td className="text-center py-2 px-3 text-slate-600">60%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Technical Roles</td>
                        <td className="text-center py-2 px-3 text-slate-600">12</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">7</td>
                        <td className="text-center py-2 px-3 text-slate-600">42%</td>
                        <td className="text-center py-2 px-3 text-slate-600">58%</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Managerial / Admin Roles</td>
                        <td className="text-center py-2 px-3 text-slate-600">10</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">50%</td>
                        <td className="text-center py-2 px-3 text-slate-600">50%</td>
                      </tr>
                      <tr className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-2 px-3 text-slate-700 font-semibold">Support / Operational Roles</td>
                        <td className="text-center py-2 px-3 text-slate-600">5</td>
                        <td className="text-center py-2 px-3 text-slate-600">2</td>
                        <td className="text-center py-2 px-3 text-slate-600">3</td>
                        <td className="text-center py-2 px-3 text-slate-600">40%</td>
                        <td className="text-center py-2 px-3 text-slate-600">60%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4: Performance After Promotion + Admin Impact */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Performance Evaluation After Promotion
                </h2>
              </div>
              <div className="p-6 flex-1">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-700">3 Months</span>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                          <span className="text-slate-600">Exceeds</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-3 h-3 rounded-full bg-sky-500"></span>
                          <span className="text-slate-600">Meets</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-3 h-3 rounded-full bg-red-500"></span>
                          <span className="text-slate-600">Below</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-8 bg-white rounded-lg overflow-hidden flex shadow-sm">
                        <div className="bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '29%' }}>29%</div>
                        <div className="bg-sky-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '63%' }}>63%</div>
                        <div className="bg-red-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '8%' }}>8%</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-lg p-4 border border-sky-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-700">6 Months</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-8 bg-white rounded-lg overflow-hidden flex shadow-sm">
                        <div className="bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '44%' }}>44%</div>
                        <div className="bg-sky-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '50%' }}>50%</div>
                        <div className="bg-red-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '6%' }}>6%</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-4 border border-violet-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-700">9 Months</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-8 bg-white rounded-lg overflow-hidden flex shadow-sm">
                        <div className="bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '53%' }}>53%</div>
                        <div className="bg-sky-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '43%' }}>43%</div>
                        <div className="bg-red-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '4%' }}>4%</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-700">12 Months</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-8 bg-white rounded-lg overflow-hidden flex shadow-sm">
                        <div className="bg-emerald-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '61%' }}>61%</div>
                        <div className="bg-sky-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '37%' }}>37%</div>
                        <div className="bg-red-500 flex items-center justify-center text-white text-xs font-semibold" style={{ width: '2%' }}>2%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden flex flex-col">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Administrative Impact of Promotion
                </h2>
              </div>
              <div className="p-6 flex-1 overflow-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-right py-3 px-3 font-semibold text-slate-700 w-[18%]">Metric</th>
                      <th className="text-right py-3 px-3 font-semibold text-slate-700 w-[22%]">Description</th>
                      <th className="text-center py-3 px-3 font-semibold text-slate-700 w-[12%]">Current Yr</th>
                      <th className="text-center py-3 px-3 font-semibold text-slate-700 w-[12%]">Previous Yr</th>
                      <th className="text-center py-3 px-3 font-semibold text-slate-700 w-[10%]">Change</th>
                      <th className="text-right py-3 px-3 font-semibold text-slate-700 w-[26%]">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">Avg Processing Time</td>
                      <td className="py-4 px-3 text-slate-600">Days from approval to final implementation</td>
                      <td className="text-center py-4 px-3 text-slate-600">14.5 days</td>
                      <td className="text-center py-4 px-3 text-slate-600">18.2 days</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                          ⬇️ 20%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Improved efficiency — faster HR closure</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">Avg Approval Levels</td>
                      <td className="py-4 px-3 text-slate-600">Number of hierarchy approvals required</td>
                      <td className="text-center py-4 px-3 text-slate-600">3.4</td>
                      <td className="text-center py-4 px-3 text-slate-600">3.8</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                          ⬇️ 11%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Streamlined workflow; reduced bureaucracy</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">Avg Documents Processed</td>
                      <td className="py-4 px-3 text-slate-600">Documents per promotion (letters, pay slips, updates)</td>
                      <td className="text-center py-4 px-3 text-slate-600">8.2</td>
                      <td className="text-center py-4 px-3 text-slate-600">9.5</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                          ⬇️ 14%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Simplified documentation</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">System Update Time</td>
                      <td className="py-4 px-3 text-slate-600">Time for HRIS / Payroll / Access systems to update</td>
                      <td className="text-center py-4 px-3 text-slate-600">3.1 days</td>
                      <td className="text-center py-4 px-3 text-slate-600">4.0 days</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                          ⬇️ 23%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Faster backend system updates</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">Rework / Corrections Rate</td>
                      <td className="py-4 px-3 text-slate-600">% of promotions requiring HR corrections post-update</td>
                      <td className="text-center py-4 px-3 text-slate-600">3.8%</td>
                      <td className="text-center py-4 px-3 text-slate-600">5.4%</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                          ⬇️ 30%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Fewer admin errors</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-3 text-slate-700 font-semibold">Automation Coverage</td>
                      <td className="py-4 px-3 text-slate-600">% of promotion processes handled via HR automation</td>
                      <td className="text-center py-4 px-3 text-slate-600">68%</td>
                      <td className="text-center py-4 px-3 text-slate-600">54%</td>
                      <td className="text-center py-4 px-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sky-100 text-sky-700 font-semibold">
                          ⬆️ 26%
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-600">Higher automation adoption</td>
                    </tr>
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

export default EmployeeMovementsDashboard;

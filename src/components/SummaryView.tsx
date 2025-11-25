import { BarChart3, Target, Handshake, Repeat, Building2, ChevronLeft, Users, FileText, UserPlus, Clock, TrendingUp, UserCheck, UserMinus, BarChart2, Briefcase, CheckCircle2, DollarSign, TrendingDown, ArrowLeftRight, Award, Timer, LogOut, Calendar } from 'lucide-react';
import Sparkline from './Sparkline';
import MicroBar from './MicroBar';
import MiniDonut from './MiniDonut';
import TrendIndicator from './TrendIndicator';
import GenderDistributionChart from './GenderDistributionChart';

interface SummaryViewProps {
  onNavigate: (view: string) => void;
}

export default function SummaryView({ onNavigate }: SummaryViewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            FAHR Talent Intelligence Dashboard
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-blue-500 mr-auto mb-6 rounded-full"></div>
        </div>

        <div className="space-y-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-6 transition-all duration-300 border border-teal-200 backdrop-blur-sm group hover:-translate-y-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-teal-600 transform group-hover:scale-110 transition-transform duration-300">
                <BarChart3 size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Vacancies & Budget
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Users size={16} className="text-teal-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">820</div>
                <div className="text-xs text-slate-600 text-center mt-1">Total Positions</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Briefcase size={16} className="text-orange-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">210</div>
                <div className="text-xs text-slate-600 text-center mt-1">Open Positions</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle2 size={16} className="text-green-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">610</div>
                <div className="text-xs text-slate-600 text-center mt-1">Closed Positions</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Clock size={16} className="text-purple-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">42</div>
                <div className="text-xs text-slate-600 text-center mt-1">Avg. Days to Close</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Target size={16} className="text-amber-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">85%</div>
                <div className="text-xs text-slate-600 text-center mt-1">% Budgeted</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <UserCheck size={16} className="text-violet-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">68%</div>
                <div className="text-xs text-slate-600 text-center mt-1">% Emirati</div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('vacancies-budget')}
              className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
            >
              <ChevronLeft
                size={20}
                className="mr-1 transform group-hover:-translate-x-1 transition-transform"
              />
              <span>View Dashboard</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 transition-all duration-300 border border-blue-200 backdrop-blur-sm group hover:-translate-y-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-blue-600 transform group-hover:scale-110 transition-transform duration-300">
                <Target size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Sourcing
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <FileText size={16} className="text-blue-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">1,245</div>
                <div className="text-xs text-slate-600 text-center mt-1">Total Applications</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Users size={16} className="text-cyan-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">892</div>
                <div className="text-xs text-slate-600 text-center mt-1">Unique Applicants</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp size={16} className="text-indigo-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">5.9</div>
                <div className="text-xs text-slate-600 text-center mt-1">Avg. per Vacancy</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Target size={16} className="text-emerald-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">31%</div>
                <div className="text-xs text-slate-600 text-center mt-1">Conversion Rate</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors col-span-2">
                <div className="flex items-center justify-center mb-2">
                  <UserCheck size={16} className="text-violet-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">42%</div>
                <div className="text-xs text-slate-600 text-center mt-1">% Emirati Applicants</div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('sourcing')}
              className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
            >
              <ChevronLeft
                size={20}
                className="mr-1 transform group-hover:-translate-x-1 transition-transform"
              />
              <span>View Dashboard</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 transition-all duration-300 border border-emerald-200 backdrop-blur-sm group hover:-translate-y-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-emerald-600 transform group-hover:scale-110 transition-transform duration-300">
                <Handshake size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Hiring
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <FileText size={16} className="text-emerald-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">156</div>
                <div className="text-xs text-slate-600 text-center mt-1">Offers Made</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <UserPlus size={16} className="text-teal-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">143</div>
                <div className="text-xs text-slate-600 text-center mt-1">Hires Completed</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle2 size={16} className="text-green-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">91.7%</div>
                <div className="text-xs text-slate-600 text-center mt-1">Acceptance Rate</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Timer size={16} className="text-blue-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">14</div>
                <div className="text-xs text-slate-600 text-center mt-1">Avg. Onboarding Days</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <UserCheck size={16} className="text-violet-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">55%</div>
                <div className="text-xs text-slate-600 text-center mt-1">% Emirati Hires</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Clock size={16} className="text-orange-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">24</div>
                <div className="text-xs text-slate-600 text-center mt-1">Under Probation</div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('hiring')}
              className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
            >
              <ChevronLeft
                size={20}
                className="mr-1 transform group-hover:-translate-x-1 transition-transform"
              />
              <span>View Dashboard</span>
            </button>
          </div>
          </div>

          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg p-6 transition-all duration-300 border border-sky-200 backdrop-blur-sm group hover:-translate-y-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-sky-600 transform group-hover:scale-110 transition-transform duration-300">
                <Repeat size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Employee Movements
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <ArrowLeftRight size={16} className="text-sky-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">89</div>
                <div className="text-xs text-slate-600 text-center mt-1">Transfers</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Award size={16} className="text-amber-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">54</div>
                <div className="text-xs text-slate-600 text-center mt-1">Promotions</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Repeat size={16} className="text-blue-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">32</div>
                <div className="text-xs text-slate-600 text-center mt-1">Role Transitions</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp size={16} className="text-emerald-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">9.4%</div>
                <div className="text-xs text-slate-600 text-center mt-1">Mobility Rate</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors col-span-2">
                <div className="flex items-center justify-center mb-2">
                  <Clock size={16} className="text-purple-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">2.3 yrs</div>
                <div className="text-xs text-slate-600 text-center mt-1">Avg. Time Between Moves</div>
              </div>
            </div>

            <button
              onClick={() => {}}
              className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
            >
              <ChevronLeft
                size={20}
                className="mr-1 transform group-hover:-translate-x-1 transition-transform"
              />
              <span>View Dashboard</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg p-6 transition-all duration-300 border border-sky-200 backdrop-blur-sm group hover:-translate-y-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-sky-600 transform group-hover:scale-110 transition-transform duration-300">
                <Building2 size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Turnover
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <TrendingDown size={16} className="text-amber-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">8.2%</div>
                <div className="text-xs text-slate-600 text-center mt-1">Attrition Rate</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <UserMinus size={16} className="text-red-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">67</div>
                <div className="text-xs text-slate-600 text-center mt-1">Resignations</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <Calendar size={16} className="text-blue-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">4.7</div>
                <div className="text-xs text-slate-600 text-center mt-1">Avg. Tenure (yrs)</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <UserCheck size={16} className="text-violet-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">6.8%</div>
                <div className="text-xs text-slate-600 text-center mt-1">% Emirati Attrition</div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 p-3 hover:bg-white/80 transition-colors">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle2 size={16} className="text-green-600" />
                </div>
                <div className="text-xl font-bold text-slate-900 text-center">78%</div>
                <div className="text-xs text-slate-600 text-center mt-1">Exit Interview Completion</div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('turnover')}
              className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
            >
              <ChevronLeft
                size={20}
                className="mr-1 transform group-hover:-translate-x-1 transition-transform"
              />
              <span>View Dashboard</span>
            </button>
          </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-white/50">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-slate-600 text-sm">
              Last updated: October 27, 2025 at 01:27 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

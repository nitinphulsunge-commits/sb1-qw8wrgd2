import { useState } from 'react';
import { BarChart3, Target, Handshake, Repeat, Building2, ChevronLeft, Users, UserCheck, UserX, FileText, UserPlus, TrendingUp, ArrowRightLeft, Award, LogOut, UserMinus, Calendar, Clock, DollarSign, Briefcase, TrendingDown, CheckCircle, ArrowUp, GraduationCap, BookOpen, Star, ClipboardCheck } from 'lucide-react';
import VacanciesBudget from './components/VacanciesBudget';
import SummaryView from './components/SummaryView';
import Sourcing from './components/Sourcing';
import HiringDashboard from './components/HiringDashboard';
import TurnoverDashboard from './components/TurnoverDashboard';
import EmployeeMovementsDashboard from './components/EmployeeMovementsDashboard';
import PerformanceDashboard from './components/PerformanceDashboard';

type View = 'landing' | 'summary' | 'vacancies-budget' | 'sourcing' | 'hiring' | 'turnover' | 'employee-movements' | 'performance';

interface KPI {
  label: string;
  value: string;
  icon: typeof Users;
  iconColor: string;
}

interface DashboardCard {
  icon: typeof BarChart3;
  title: string;
  description: string;
  color: string;
  iconColor: string;
  link: string;
  kpis: KPI[];
  onClick: () => void;
}

function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const dashboardCards: DashboardCard[] = [
    {
      icon: BarChart3,
      title: 'Vacancies & Budget',
      description: 'Track open positions and recruitment budget allocation',
      color: 'bg-gradient-to-br from-teal-50 to-cyan-50',
      iconColor: 'text-teal-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Total Positions', value: '820', icon: Users, iconColor: 'text-teal-600' },
        { label: 'Open Positions', value: '210', icon: UserCheck, iconColor: 'text-blue-600' },
        { label: 'Closed Positions', value: '610', icon: UserX, iconColor: 'text-slate-600' },
        { label: 'Budget Utilized', value: '68%', icon: DollarSign, iconColor: 'text-emerald-600' },
        { label: 'Avg. Time to Fill', value: '45d', icon: Clock, iconColor: 'text-orange-600' }
      ],
      onClick: () => setCurrentView('vacancies-budget')
    },
    {
      icon: Target,
      title: 'Sourcing',
      description: 'Monitor candidate pipeline and sourcing channels',
      color: 'bg-gradient-to-br from-blue-50 to-indigo-50',
      iconColor: 'text-blue-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Applicants Applied by Entity', value: '1,245', icon: Building2, iconColor: 'text-blue-600' },
        { label: 'Multiple Vacancies', value: '387', icon: FileText, iconColor: 'text-purple-600' },
        { label: 'Emirati vs Non-Emirati', value: '32:68', icon: Users, iconColor: 'text-emerald-600' },
        { label: 'Matching Efficiency Scores', value: '78%', icon: Award, iconColor: 'text-amber-600' },
        { label: 'Top Vacancy Applications', value: '245', icon: TrendingUp, iconColor: 'text-teal-600' }
      ],
      onClick: () => setCurrentView('sourcing')
    },
    {
      icon: Handshake,
      title: 'Hiring',
      description: 'Analyze hiring metrics and onboarding progress',
      color: 'bg-gradient-to-br from-emerald-50 to-teal-50',
      iconColor: 'text-emerald-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Positions Under Probation', value: '24', icon: Clock, iconColor: 'text-orange-600' },
        { label: 'Average Time to Hire', value: '42d', icon: Calendar, iconColor: 'text-blue-600' },
        { label: 'New Hire Retention Rate', value: '89%', icon: TrendingUp, iconColor: 'text-green-600' },
        { label: 'New Hire Probation Evaluations', value: '18', icon: FileText, iconColor: 'text-purple-600' },
        { label: 'Hires Completed', value: '143', icon: UserPlus, iconColor: 'text-teal-600' }
      ],
      onClick: () => setCurrentView('hiring')
    },
    {
      icon: Repeat,
      title: 'Employee Movements and Promotions',
      description: 'Track internal transfers, promotions, and role transitions.',
      color: 'bg-gradient-to-br from-sky-50 to-blue-50',
      iconColor: 'text-sky-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Internally Filled Positions', value: '127', icon: UserCheck, iconColor: 'text-sky-600' },
        { label: 'Annual Promotion Rate', value: '12.5%', icon: TrendingUp, iconColor: 'text-emerald-600' },
        { label: 'Avg. Tenure Before Promotion', value: '3.2y', icon: Clock, iconColor: 'text-blue-600' },
        { label: 'Internal Department Transfers', value: '89', icon: ArrowRightLeft, iconColor: 'text-purple-600' },
        { label: 'Women in Promotions', value: '42%', icon: Users, iconColor: 'text-pink-600' }
      ],
      onClick: () => setCurrentView('employee-movements')
    },
    {
      icon: Award,
      title: 'Performance and Development',
      description: 'Monitor employee performance metrics and development programs',
      color: 'bg-gradient-to-br from-purple-50 to-pink-50',
      iconColor: 'text-purple-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Employees Officially Evaluated', value: '92%', icon: CheckCircle, iconColor: 'text-green-600' },
        { label: 'Improvement Rate After Evaluation', value: '67%', icon: ArrowUp, iconColor: 'text-emerald-600' },
        { label: 'Development Program Participants', value: '1,245', icon: GraduationCap, iconColor: 'text-blue-600' },
        { label: 'External Training Participation', value: '38%', icon: BookOpen, iconColor: 'text-purple-600' },
        { label: 'Avg Program Effectiveness Rating', value: '4.3/5', icon: Star, iconColor: 'text-amber-500' },
        { label: 'Development Plan Compliance', value: '81%', icon: ClipboardCheck, iconColor: 'text-teal-600' }
      ],
      onClick: () => setCurrentView('performance')
    },
    {
      icon: Building2,
      title: 'Turnover',
      description: 'Understand attrition patterns and retention insights',
      color: 'bg-gradient-to-br from-sky-50 to-blue-50',
      iconColor: 'text-sky-600',
      link: 'View Dashboard',
      kpis: [
        { label: 'Attrition Rate', value: '8.2%', icon: TrendingDown, iconColor: 'text-amber-600' },
        { label: 'Resignations', value: '67', icon: UserMinus, iconColor: 'text-red-600' },
        { label: 'Avg. Tenure', value: '4.7 yrs', icon: Calendar, iconColor: 'text-blue-600' },
        { label: '% Emirati Attrition', value: '6.8%', icon: Users, iconColor: 'text-purple-600' },
        { label: 'Exit Interview Completion', value: '78%', icon: FileText, iconColor: 'text-green-600' }
      ],
      onClick: () => setCurrentView('turnover')
    }
  ];

  if (currentView === 'vacancies-budget') {
    return <VacanciesBudget onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'sourcing') {
    return <Sourcing onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'hiring') {
    return <HiringDashboard onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'turnover') {
    return <TurnoverDashboard onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'employee-movements') {
    return <EmployeeMovementsDashboard onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'performance') {
    return <PerformanceDashboard onBack={() => setCurrentView('landing')} />;
  }

  if (currentView === 'summary') {
    return <SummaryView onNavigate={(view) => setCurrentView(view as View)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Talent Intelligence Dashboard
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-blue-500 mr-auto mb-6 rounded-full"></div>
          <p className="text-xl text-slate-600 font-light">
            Track your workforce journey from hiring to retention
          </p>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="space-y-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardCards.map((card, index) => (
            <div
              key={index}
              className={`${card.color} rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/50 backdrop-blur-sm group hover:-translate-y-1 flex flex-col`}
            >
              <div className={`${card.iconColor} mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                <card.icon size={40} strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                {card.title}
              </h3>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {card.description}
              </p>

              {/* KPI Mini Blocks */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {card.kpis.map((kpi, kpiIndex) => (
                  <div
                    key={kpiIndex}
                    className="bg-white/60 backdrop-blur-sm rounded-lg border border-white/80 hover:bg-white/80 transition-colors h-28 flex flex-col items-center justify-center text-center p-3"
                  >
                    <div className={`${kpi.iconColor} mb-2 flex-shrink-0 h-5 flex items-center justify-center`}>
                      <kpi.icon size={20} strokeWidth={2} />
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mb-1 leading-none h-8 flex items-center justify-center">
                      {kpi.value}
                    </div>
                    <div className="text-xs text-slate-600 leading-tight h-8 flex items-center justify-center">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={card.onClick}
                className="flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group mt-auto"
              >
                <ChevronLeft
                  size={20}
                  className="mr-1 transform group-hover:-translate-x-1 transition-transform"
                />
                <span>{card.link}</span>
              </button>
            </div>
          ))}
          </div>
        </div>

        {/* Footer Status */}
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

export default App;

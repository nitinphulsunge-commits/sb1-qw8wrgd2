import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowRight } from 'lucide-react';
import SingleLineChart from './SingleLineChart';
import LineChart from './LineChart';
import HorizontalBarChart from './HorizontalBarChart';
import VerticalBarChart from './VerticalBarChart';
import DonutChart from './DonutChart';
import TrainingStackedBars from './TrainingStackedBars';
import GroupedBarChart from './GroupedBarChart';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface CertificationsTrend {
  month: string;
  count: number;
}

interface LeadershipPlan {
  department: string;
  employee_count: number;
}

interface TrainingProgram {
  month: string;
  technical: number;
  soft_skills: number;
  compliance: number;
}

interface EvaluationScore {
  department: string;
  score: number;
}

interface PIPTrend {
  month: string;
  count: number;
}

interface Satisfaction {
  category: string;
  percentage: number;
}

interface PromotionData {
  department: string;
  job_promotion: number;
  financial_promotion: number;
}

interface Promotion {
  type: string;
  count: number;
}

interface AwardNomination {
  category: string;
  count: number;
}

interface Workshop {
  workshop_name: string;
  participants: number;
  month?: string;
}

interface PromotionNomination {
  category: string;
  count: number;
}

interface PerformanceDashboardProps {
  onBack?: () => void;
}

function PerformanceDashboard({ onBack }: PerformanceDashboardProps) {
  const [certifications, setCertifications] = useState<CertificationsTrend[]>([]);
  const [leadership, setLeadership] = useState<LeadershipPlan[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationScore[]>([]);
  const [pip, setPip] = useState<PIPTrend[]>([]);
  const [promotionsData, setPromotionsData] = useState<PromotionData[]>([]);
  const [promotionNominations, setPromotionNominations] = useState<PromotionNomination[]>([]);
  const [satisfaction, setSatisfaction] = useState<Satisfaction[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [
          { data: certData },
          { data: leaderData },
          { data: evalData },
          { data: pipData },
          { data: promoData },
          { data: promoNomData },
          { data: satData },
          { data: workshopData }
        ] = await Promise.all([
          supabase.from('certifications_trend').select('*').order('created_at'),
          supabase.from('leadership_plans').select('*').order('employee_count', { ascending: false }),
          supabase.from('evaluation_scores').select('*').order('department'),
          supabase.from('pip_trend').select('*').order('created_at'),
          supabase.from('promotions_data').select('*').order('job_promotion', { ascending: false }),
          supabase.from('promotion_nominations').select('*').order('count', { ascending: false }),
          supabase.from('employee_satisfaction').select('*'),
          supabase.from('workshops').select('*').order('created_at')
        ]);

        if (certData) setCertifications(certData);
        if (leaderData) setLeadership(leaderData);
        if (evalData) setEvaluation(evalData);
        if (pipData) setPip(pipData);
        if (promoData) setPromotionsData(promoData);
        if (promoNomData) setPromotionNominations(promoNomData);
        if (satData) setSatisfaction(satData);
        if (workshopData) setWorkshops(workshopData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-slate-600 text-lg">Loading dashboard...</div>
      </div>
    );
  }

  const leadershipBarData = leadership.map(l => ({
    label: l.department,
    value: l.employee_count
  }));

  const certLineData = certifications.map(c => ({
    month: c.month,
    value: c.count
  }));

  const pipLineData = pip.map(p => ({
    month: p.month,
    value: p.count
  }));

  const workshopColumnData = workshops.map(w => ({
    label: w.month || w.workshop_name,
    value: w.participants
  }));

  const jobPromotionBarData = promotionsData.map(p => ({
    label: p.department,
    value: p.job_promotion
  }));

  const financialPromotionBarData = promotionsData.map(p => ({
    label: p.department,
    value: p.financial_promotion
  }));

  const promotionNominationDonutData = promotionNominations.map((n, idx) => {
    const colors = ['#10B981', '#94A3B8'];
    return {
      label: n.category,
      value: n.count,
      color: colors[idx] || '#6B7280'
    };
  });

  const evaluationColumnData = evaluation.map(e => ({
    label: e.department,
    value: Number(e.score)
  }));

  const satisfactionDonutData = satisfaction.map(s => {
    const colors: Record<string, string> = {
      'Very Satisfied': '#10B981',
      'Satisfied': '#3B82F6',
      'Neutral': '#F59E0B',
      'Dissatisfied': '#EF4444'
    };
    return {
      label: s.category,
      value: Number(s.percentage),
      color: colors[s.category] || '#6B7280'
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
      <div className="max-w-[2000px] mx-auto px-4 py-4">
        <div className="mb-4">
          {onBack && (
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
          )}

          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">
              Performance & Development
            </h1>
            <p className="text-sm text-slate-600 font-light">
              Employee growth, evaluations, and development programs
            </p>
          </div>

          <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 mt-3 rounded-full mr-auto"></div>
        </div>

        <div className="space-y-3">
          {/* Row 1: Leadership Plans, Certifications, PIPs */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Employees in Leadership Plans
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <HorizontalBarChart data={leadershipBarData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Number of Awarded Certifications
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <SingleLineChart data={certLineData} color="#10B981" />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Performance Improvement Plans (PIPs)
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <SingleLineChart data={pipLineData} color="#F59E0B" />
              </div>
            </div>
          </div>

          {/* Row 2: Workshops, Job Promotions, Financial Promotions */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Internal Workshops Conducted
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <VerticalBarChart data={workshopColumnData} showTarget={false} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Eligible for Job Promotion
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <HorizontalBarChart data={jobPromotionBarData} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Eligible for Financial Promotion
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <HorizontalBarChart data={financialPromotionBarData} />
              </div>
            </div>
          </div>

          {/* Row 3: Promotion Nominations, Avg Evaluation Score, Satisfaction */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Promotion Nominations After Excellent Evaluation
                </h2>
              </div>
              <div className="p-6">
                <DonutChart
                  data={promotionNominationDonutData}
                  centerText="70%"
                  subtitle="Nominated"
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Average Employee Evaluation Score
                </h2>
              </div>
              <div className="p-6" style={{ minHeight: '300px' }}>
                <VerticalBarChart data={evaluationColumnData} showTarget={false} />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
              <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
                  Employee Satisfaction with Performance Evaluation
                </h2>
              </div>
              <div className="p-6">
                <DonutChart
                  data={satisfactionDonutData}
                  centerText="77%"
                  subtitle="Satisfied"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDashboard;

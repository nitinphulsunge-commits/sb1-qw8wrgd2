import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface TrendIndicatorProps {
  value: number;
  suffix?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function TrendIndicator({
  value,
  suffix = '%',
  showIcon = true,
  size = 'sm'
}: TrendIndicatorProps) {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16
  };

  const getColor = () => {
    if (isNeutral) return 'text-slate-500';
    return isPositive ? 'text-emerald-600' : 'text-red-600';
  };

  const getBgColor = () => {
    if (isNeutral) return 'bg-slate-100';
    return isPositive ? 'bg-emerald-50' : 'bg-red-50';
  };

  const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;

  return (
    <div
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${getBgColor()} ${getColor()} ${sizeClasses[size]} font-semibold`}
    >
      {showIcon && <Icon size={iconSizes[size]} strokeWidth={2.5} />}
      <span>
        {isPositive ? '+' : ''}{value}{suffix}
      </span>
    </div>
  );
}

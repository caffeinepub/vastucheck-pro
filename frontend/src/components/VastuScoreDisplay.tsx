interface VastuScoreDisplayProps {
  score: number;
  status: string;
}

function getStatusConfig(status: string) {
  switch (status) {
    case 'Excellent Vastu':
      return {
        color: '#22c55e',
        bgClass: 'bg-green-50 dark:bg-green-950/30',
        borderClass: 'border-green-200 dark:border-green-800',
        textClass: 'text-green-700 dark:text-green-400',
        badgeClass: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        emoji: '✨',
        strokeColor: '#22c55e',
      };
    case 'Good with Minor Corrections':
      return {
        color: '#f59e0b',
        bgClass: 'bg-amber-50 dark:bg-amber-950/30',
        borderClass: 'border-amber-200 dark:border-amber-800',
        textClass: 'text-amber-700 dark:text-amber-400',
        badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
        emoji: '👍',
        strokeColor: '#f59e0b',
      };
    case 'Needs Improvement':
      return {
        color: '#f97316',
        bgClass: 'bg-orange-50 dark:bg-orange-950/30',
        borderClass: 'border-orange-200 dark:border-orange-800',
        textClass: 'text-orange-700 dark:text-orange-400',
        badgeClass: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
        emoji: '⚠️',
        strokeColor: '#f97316',
      };
    default: // Major Vastu Issues
      return {
        color: '#ef4444',
        bgClass: 'bg-red-50 dark:bg-red-950/30',
        borderClass: 'border-red-200 dark:border-red-800',
        textClass: 'text-red-700 dark:text-red-400',
        badgeClass: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        emoji: '🚨',
        strokeColor: '#ef4444',
      };
  }
}

export default function VastuScoreDisplay({ score, status }: VastuScoreDisplayProps) {
  const config = getStatusConfig(status);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`rounded-2xl border-2 ${config.borderClass} ${config.bgClass} p-8 text-center`}>
      {/* Circular Score Gauge */}
      <div className="relative inline-flex items-center justify-center mb-6">
        <svg width="200" height="200" className="score-ring -rotate-90">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-muted/30"
          />
          {/* Score arc */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={config.strokeColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        {/* Score text in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-serif text-5xl font-bold text-foreground">{score}</span>
          <span className="text-muted-foreground text-sm font-medium">out of 100</span>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold ${config.badgeClass} mb-3`}>
        <span>{config.emoji}</span>
        <span>{status}</span>
      </div>

      {/* Score interpretation */}
      <p className={`text-sm font-medium ${config.textClass} mt-2`}>
        {score >= 80 && 'Your property has excellent Vastu alignment. Congratulations!'}
        {score >= 60 && score < 80 && 'Your property has good Vastu with a few areas to improve.'}
        {score >= 40 && score < 60 && 'Several Vastu corrections are recommended for this property.'}
        {score < 40 && 'This property has significant Vastu issues that need attention.'}
      </p>
    </div>
  );
}

export { getStatusConfig };

import type { FieldResult } from '../backend';
import { CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface FieldBreakdownProps {
  results: FieldResult[];
}

const correctionTips: Record<string, Record<string, string>> = {
  'Main Entrance': {
    South: 'A South-facing entrance is considered inauspicious. Place a Vastu pyramid or Swastik symbol at the entrance. Use bright lighting and keep the entrance clean. Consider placing a Vastu-compliant nameplate.',
    West: 'A West-facing entrance is neutral. Enhance it with good lighting and a welcoming doormat. Place a Ganesh idol near the entrance for positive energy.',
    default: 'Ensure the entrance is well-lit, clean, and free from obstructions. A North or East-facing entrance is most auspicious.',
  },
  Kitchen: {
    'North-East': 'Kitchen in the North-East is highly inauspicious as it disturbs the sacred energy of this corner. Consider relocating cooking activities or placing a Vastu yantra to neutralize negative effects.',
    North: 'Kitchen in the North can cause financial instability. Place a Vastu pyramid in the kitchen and ensure the cooking stove faces East or South-East.',
    South: 'Kitchen in the South is acceptable but not ideal. Ensure the cooking stove faces East and keep the kitchen clean and well-ventilated.',
    West: 'Kitchen in the West is neutral. Ensure the cooking stove faces East or South-East for better Vastu compliance.',
    default: 'The ideal kitchen direction is South-East (Agni corner). Ensure the cooking stove faces East while cooking.',
  },
  'Master Bedroom': {
    'North-East': 'Master bedroom in the North-East is inauspicious and can cause health issues. Sleep with your head pointing South or East. Place heavy furniture in the South-West corner of the room.',
    'South-East': 'Master bedroom in the South-East can cause arguments and health issues. Use calming colors like blue or green. Ensure the bed is placed in the South-West corner of the room.',
    default: 'The ideal master bedroom is in the South-West. Sleep with your head pointing South for better health and prosperity.',
  },
  'Living Room': {
    'South-West': 'Living room in the South-West is neutral but not ideal. Keep this area clutter-free and well-lit. Place heavy furniture in the South or West walls.',
    default: 'The ideal living room is in the North-East or North. Keep it bright, airy, and clutter-free for positive energy flow.',
  },
  'Pooja Room': {
    'South-West': 'Pooja room in the South-West is highly inauspicious. This can cause negative energy in the home. Consider relocating the prayer space to the North-East corner.',
    South: 'Pooja room in the South is not recommended. Place a Vastu yantra and ensure the idols face East or West during prayers.',
    default: 'The ideal Pooja room is in the North-East corner. Ensure idols face East or West and the room is kept clean and fragrant.',
  },
  Toilet: {
    'North-East': 'Toilet in the North-East is highly inauspicious and can cause serious Vastu defects. Place a Vastu pyramid or sea salt in the toilet. Keep the toilet lid closed and the door shut at all times.',
    North: 'Toilet in the North can affect career and finances. Keep it clean, use sea salt in a bowl to absorb negative energy, and ensure proper ventilation.',
    East: 'Toilet in the East can affect health. Ensure proper ventilation and keep it clean. Place a Vastu pyramid to neutralize effects.',
    default: 'Ensure the toilet is always clean, well-ventilated, and the door is kept closed. Avoid placing it in the North-East corner.',
  },
  Balcony: {
    South: 'Balcony in the South can cause excessive heat and negative energy. Use plants and water features to balance the energy.',
    North: 'Balcony in the North is good for career and finances. Keep it clean and add plants for positive energy.',
    West: 'Balcony in the West is neutral. Add plants and ensure it is clean and well-maintained.',
    default: 'The ideal balcony direction is East or North. Keep it clean, add plants, and ensure good ventilation.',
  },
  Staircase: {
    'North-East': 'Staircase in the North-East is inauspicious and can cause financial and health issues. Place a Vastu pyramid at the base of the staircase and keep the area well-lit.',
    North: 'Staircase in the North can affect career growth. Ensure it is well-lit and clutter-free.',
    East: 'Staircase in the East is neutral. Keep it well-lit and ensure the steps are in odd numbers.',
    default: 'The ideal staircase direction is South or South-West. Ensure steps are in odd numbers and the staircase is well-lit.',
  },
  'Open Area': {
    'South-West': 'Open area in the South-West is inauspicious. This corner should be heavy and closed. Consider adding a boundary wall or heavy plants.',
    South: 'Open area in the South can cause energy imbalance. Add boundary walls or dense plants to contain energy.',
    West: 'Open area in the West is neutral. Keep it clean and add plants for positive energy.',
    default: 'The ideal open area is in the North-East corner. Keep it clean, open, and add a water feature or garden for positive energy.',
  },
};

function getCorrectionTip(field: string, value: string): string {
  const fieldTips = correctionTips[field];
  if (!fieldTips) return 'Consult a Vastu expert for specific guidance on this parameter.';
  return fieldTips[value] || fieldTips.default || 'Consult a Vastu expert for specific guidance on this parameter.';
}

function getFieldIcon(field: string): string {
  const icons: Record<string, string> = {
    'Main Entrance': '🚪',
    Kitchen: '🍳',
    'Master Bedroom': '🛏️',
    'Living Room': '🛋️',
    'Pooja Room': '🪔',
    Toilet: '🚿',
    Balcony: '🏠',
    Staircase: '🪜',
    'Open Area': '🌿',
  };
  return icons[field] || '📍';
}

function EvaluationBadge({ evaluation, points }: { evaluation: string; points: bigint }) {
  const pointsNum = Number(points);
  if (evaluation === 'Ideal') {
    return (
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 text-xs font-semibold">
          <CheckCircle className="w-3 h-3" />
          Ideal
        </span>
        <span className="text-green-600 dark:text-green-400 text-xs font-bold">+{pointsNum}</span>
      </div>
    );
  }
  if (evaluation === 'Neutral') {
    return (
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 text-xs font-semibold">
          <AlertTriangle className="w-3 h-3" />
          Neutral
        </span>
        <span className="text-amber-600 dark:text-amber-400 text-xs font-bold">+{pointsNum}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 text-xs font-semibold">
        <XCircle className="w-3 h-3" />
        Negative
      </span>
      <span className="text-red-600 dark:text-red-400 text-xs font-bold">{pointsNum}</span>
    </div>
  );
}

function FieldCard({ result }: { result: FieldResult }) {
  const [expanded, setExpanded] = useState(false);
  const showTip = result.evaluation !== 'Ideal';
  const tip = getCorrectionTip(result.field, result.value);

  return (
    <div
      className={`rounded-xl border p-4 transition-all duration-200 ${
        result.evaluation === 'Ideal'
          ? 'border-green-200 bg-green-50/50 dark:border-green-800/50 dark:bg-green-950/20'
          : result.evaluation === 'Neutral'
          ? 'border-amber-200 bg-amber-50/50 dark:border-amber-800/50 dark:bg-amber-950/20'
          : 'border-red-200 bg-red-50/50 dark:border-red-800/50 dark:bg-red-950/20'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span className="text-xl flex-shrink-0 mt-0.5">{getFieldIcon(result.field)}</span>
          <div className="min-w-0">
            <p className="font-semibold text-foreground text-sm">{result.field}</p>
            <p className="text-muted-foreground text-xs mt-0.5">
              Selected: <span className="font-medium text-foreground">{result.value}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <EvaluationBadge evaluation={result.evaluation} points={result.points} />
          {showTip && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
            >
              {expanded ? (
                <>Hide tip <ChevronUp className="w-3 h-3" /></>
              ) : (
                <>View tip <ChevronDown className="w-3 h-3" /></>
              )}
            </button>
          )}
        </div>
      </div>

      {showTip && expanded && (
        <div className="mt-3 pt-3 border-t border-current/10">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">💡 Correction Tip: </span>
            {tip}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FieldBreakdown({ results }: FieldBreakdownProps) {
  const ideal = results.filter((r) => r.evaluation === 'Ideal');
  const neutral = results.filter((r) => r.evaluation === 'Neutral');
  const negative = results.filter((r) => r.evaluation === 'Negative');

  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
          <p className="font-serif text-2xl font-bold text-green-700 dark:text-green-400">{ideal.length}</p>
          <p className="text-xs text-green-600 dark:text-green-500 font-medium">Ideal</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
          <p className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-400">{neutral.length}</p>
          <p className="text-xs text-amber-600 dark:text-amber-500 font-medium">Neutral</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
          <p className="font-serif text-2xl font-bold text-red-700 dark:text-red-400">{negative.length}</p>
          <p className="text-xs text-red-600 dark:text-red-500 font-medium">Negative</p>
        </div>
      </div>

      {/* Field cards */}
      <div className="space-y-3">
        {results.map((result) => (
          <FieldCard key={result.field} result={result} />
        ))}
      </div>
    </div>
  );
}

import type { ScoringCriterion, SeverityInfo, RedFlag } from '../types';

export const SCORING_CRITERIA: ScoringCriterion[] = [
  {
    id: 'spo2',
    title: 'Oxygen Saturation (SpO₂ on Room Air)',
    icon: 'activity',
    helperNote: 'Must be measured on room air after stabilization. If <92%, assign 2 points and resume oxygen.',
    options: [
      { label: '≥ 95%', points: 0 },
      { label: '92–94%', points: 1 },
      { label: '< 92%', points: 2 },
    ],
  },
  {
    id: 'suprasternal',
    title: 'Suprasternal Retraction',
    icon: 'user',
    helperNote: 'Observe the suprasternal notch for visible inward movement during inspiration.',
    options: [
      { label: 'Absent', points: 0 },
      { label: 'Present', points: 2 },
    ],
  },
  {
    id: 'scalene',
    title: 'Scalene Muscle Contraction',
    icon: 'hand',
    helperNote: 'Palpation-based assessment. Seen in severe cases — palpate the lateral neck muscles during inspiration.',
    options: [
      { label: 'Absent', points: 0 },
      { label: 'Present', points: 2 },
    ],
  },
  {
    id: 'airEntry',
    title: 'Air Entry',
    icon: 'stethoscope',
    helperNote: 'Score based on worst affected lung field. Auscultate all zones bilaterally.',
    options: [
      { label: 'Normal', points: 0 },
      { label: 'Decreased at bases', points: 1 },
      { label: 'Decreased at apex and base', points: 2 },
      { label: 'Minimal / absent', points: 3 },
    ],
  },
  {
    id: 'wheezing',
    title: 'Wheezing',
    icon: 'wind',
    helperNote: 'Score based on most severe auscultation finding. Silent chest with respiratory distress is ominous.',
    options: [
      { label: 'Absent', points: 0 },
      { label: 'Expiratory only', points: 1 },
      { label: 'Inspiratory ± expiratory', points: 2 },
      { label: 'Audible without stethoscope / Silent chest', points: 3 },
    ],
  },
];

export const SEVERITY_MAP: SeverityInfo[] = [
  {
    level: 'mild',
    label: 'Mild',
    range: '0–3',
    color: '#16a34a',
    bgClass: 'severity-mild',
    recommendations: [
      'Routine bronchodilator therapy (salbutamol MDI/neb)',
      'Reassess after each bronchodilator dose',
      'Consider discharge if stable after 1–2 hours',
      'Provide asthma action plan at discharge',
    ],
  },
  {
    level: 'moderate',
    label: 'Moderate',
    range: '4–7',
    color: '#d97706',
    bgClass: 'severity-moderate',
    recommendations: [
      'Intensive bronchodilator therapy (q20min × 3 doses)',
      'Administer systemic corticosteroids (oral or IV)',
      'Add ipratropium bromide to nebulization',
      'Continuous SpO₂ monitoring',
      'Reassess PRAM after each treatment cycle',
    ],
  },
  {
    level: 'severe',
    label: 'Severe',
    range: '8–12',
    color: '#dc2626',
    bgClass: 'severity-severe',
    recommendations: [
      'Emergency management — do not delay treatment',
      'Continuous nebulization with salbutamol',
      'IV corticosteroids (methylprednisolone)',
      'Consider IV magnesium sulfate',
      'Prepare for possible intubation',
      'PICU referral / consultation',
      'Arterial blood gas if deteriorating',
    ],
  },
];

export const RED_FLAGS: RedFlag[] = [
  { id: 'lethargy', label: 'Lethargy', description: 'Drowsy, difficult to rouse' },
  { id: 'cyanosis', label: 'Cyanosis', description: 'Central cyanosis (lips, tongue)' },
  { id: 'reducedEffort', label: 'Reduced Respiratory Effort', description: 'Paradoxical or diminishing effort' },
  { id: 'alteredMental', label: 'Altered Mental Status', description: 'Confused, agitated, or unresponsive' },
  { id: 'risingPCO2', label: 'Rising pCO₂', description: 'Elevated or rising on blood gas' },
];

export function getSeverity(score: number): SeverityInfo {
  if (score <= 3) return SEVERITY_MAP[0];
  if (score <= 7) return SEVERITY_MAP[1];
  return SEVERITY_MAP[2];
}

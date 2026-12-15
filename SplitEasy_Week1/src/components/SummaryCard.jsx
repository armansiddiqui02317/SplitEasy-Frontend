
import {
  ArrowDownRight,
  ArrowUpRight,
  IndianRupee,
  Users,
  TrendingUp
} from 'lucide-react';

const icons = {
  money: IndianRupee,
  people: Users,
  up: ArrowUpRight,
  down: ArrowDownRight
};

export default function SummaryCard({
  label,
  value,
  helper,
  icon = 'money',
  tone = ''
}) {
  const Icon = icons[icon] || IndianRupee;

  return (
    <article className={`summary-card ${tone}`}>

      <div className="summary-card-top">
        <div className={`summary-icon ${tone}`}>
          <Icon size={20} strokeWidth={2} />
        </div>

        <span className="summary-card-glow">
          <TrendingUp size={16} />
        </span>
      </div>

      <div className="summary-card-content">
        <p className="summary-label">{label}</p>

        <strong className="summary-value">
          {value}
        </strong>

        <span className="summary-helper">
          {helper}
        </span>
      </div>

      <div className="summary-card-line" />

    </article>
  );
}

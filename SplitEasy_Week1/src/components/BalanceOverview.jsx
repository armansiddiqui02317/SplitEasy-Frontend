
import {
  ArrowDownRight,
  ArrowUpRight,
  Scale,
  CheckCircle2,
  Wallet
} from 'lucide-react';

import { formatCurrency } from '../utils/calculations';

export default function BalanceOverview({ balances }) {
  return (
    <section className="panel balance-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SETTLE UP</span>
          <h2>Balances</h2>
        </div>

        <span className="heading-icon">
          <Scale size={19} />
        </span>
      </div>

      <div className="balance-list">
        {balances.map((person) => {
          const gets = person.balance > 0.005;
          const owes = person.balance < -0.005;

          return (
            <article className="balance-row" key={person.id}>
              <div className="balance-person">
                <span className="balance-avatar">
                  {person.name.charAt(0).toUpperCase()}
                </span>

                <div>
                  <strong>{person.name}</strong>
                  <small>
                    <Wallet size={12} />
                    Paid {formatCurrency(person.paid)}
                  </small>
                </div>
              </div>

              <div
                className={`balance-result ${
                  gets ? 'positive' : owes ? 'negative' : ''
                }`}
              >
                {gets ? (
                  <ArrowDownRight size={16} />
                ) : owes ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <CheckCircle2 size={15} />
                )}

                <strong>
                  {formatCurrency(Math.abs(person.balance))}
                </strong>

                <small>
                  {gets ? 'gets back' : owes ? 'owes' : 'settled up'}
                </small>
              </div>
            </article>
          );
        })}

        {balances.length === 0 && (
          <p className="muted">
            Add group members to see balances.
          </p>
        )}
      </div>

      <div className="balance-note">
        <Scale size={14} />
        <p>
          Balances are calculated from each expense and its selected participants.
        </p>
      </div>
    </section>
  );
}


import {
  CalendarDays,
  ReceiptText,
  Trash2,
  ArrowUpRight,
  Wallet
} from 'lucide-react';

import { formatCurrency } from '../utils/calculations';

export default function ExpenseList({ expenses, members, onDelete }) {
  const memberName = (id) =>
    members.find((m) => m.id === id)?.name || 'Unknown member';

  return (
    <section className="panel expense-list-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">THE BREAKDOWN</span>
          <h2>Recent expenses</h2>
        </div>

        <span className="count-badge">
          {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            <Wallet size={25} />
          </span>

          <h3>No expenses yet</h3>

          <p>
            Add your first shared expense and it will show up here.
          </p>
        </div>
      ) : (
        <div className="expense-list">
          {[...expenses].reverse().map((expense) => (
            <article className="expense-row" key={expense.id}>
              <span className="expense-icon">
                <ReceiptText size={18} />
              </span>

              <div className="expense-info">
                <strong>{expense.description}</strong>

                <span>
                  Paid by {memberName(expense.paidBy)} ·{' '}
                  {expense.participants?.length || members.length} sharing
                </span>

                <small>
                  <CalendarDays size={12} />
                  {new Date(expense.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short'
                  })}
                </small>
              </div>

              <div className="expense-right">
                <strong className="expense-amount">
                  {formatCurrency(expense.amount)}
                </strong>

                <span className="expense-type">
                  <ArrowUpRight size={12} />
                  Expense
                </span>
              </div>

              <button
                className="icon-button delete-button"
                onClick={() => onDelete(expense.id)}
                aria-label={`Delete ${expense.description}`}
                title="Delete expense"
                type="button"
              >
                <Trash2 size={16} />
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

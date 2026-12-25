
import { useState } from 'react';
import {
  CalendarDays,
  ReceiptText,
  Trash2,
  ArrowUpRight,
  Wallet,
  Pencil,
  X,
  Save
} from 'lucide-react';

import { formatCurrency } from '../utils/calculations';

export default function ExpenseList({
  expenses,
  members,
  onDelete,
  onUpdate
}) {
  const [editingId, setEditingId] = useState(null);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [participants, setParticipants] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const memberName = (id) =>
    members.find((m) => m.id === id)?.name || 'Unknown member';

  function startEdit(expense) {
    setEditingId(expense.id);
    setDescription(expense.description);
    setAmount(String(expense.amount));
    setPaidBy(expense.paidBy);
    setParticipants(
      expense.participants?.length
        ? [...expense.participants]
        : members.map((m) => m.id)
    );
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setError('');
  }

  function toggleParticipant(id) {
    setParticipants((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  async function saveEdit(event) {
    event.preventDefault();

    if (saving) return;

    if (!description.trim()) {
      return setError('Please enter a description.');
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return setError('Enter an amount greater than zero.');
    }

    if (!paidBy || !members.some((m) => m.id === paidBy)) {
      return setError('Please select who paid.');
    }

    if (!participants.length) {
      return setError('Select at least one participant.');
    }

    setSaving(true);
    setError('');

    try {
      await onUpdate(editingId, {
        description: description.trim(),
        amount: Math.round(numericAmount * 100) / 100,
        paidBy,
        participants
      });

      cancelEdit();
    } catch (err) {
      setError(err.message || 'Failed to update expense.');
    } finally {
      setSaving(false);
    }
  }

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
                className="icon-button"
                onClick={() => startEdit(expense)}
                aria-label={`Edit ${expense.description}`}
                title="Edit expense"
                type="button"
                disabled={Boolean(editingId) || saving}
              >
                <Pencil size={15} />
              </button>

              <button
                className="icon-button delete-button"
                onClick={() => onDelete(expense.id)}
                aria-label={`Delete ${expense.description}`}
                title="Delete expense"
                type="button"
                disabled={Boolean(editingId) || saving}
              >
                <Trash2 size={16} />
              </button>

              {editingId === expense.id && (
                <form
                  className="expense-edit-form"
                  onSubmit={saveEdit}
                >
                  <h3>Edit expense</h3>

                  <label className="form-field">
                    <span>Description</span>
                    <input
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      maxLength={70}
                      disabled={saving}
                    />
                  </label>

                  <div className="form-grid">
                    <label className="form-field">
                      <span>Amount (₹)</span>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        disabled={saving}
                      />
                    </label>

                    <label className="form-field">
                      <span>Paid by</span>
                      <select
                        value={paidBy}
                        onChange={(e) => setPaidBy(e.target.value)}
                        disabled={saving}
                      >
                        {members.map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <span className="split-title">
                    Participants
                  </span>

                  <div className="participant-list">
                    {members.map((member) => (
                      <label className="check-chip" key={member.id}>
                        <input
                          type="checkbox"
                          checked={participants.includes(member.id)}
                          disabled={saving}
                          onChange={() => toggleParticipant(member.id)}
                        />
                        {member.name}
                      </label>
                    ))}
                  </div>

                  {error && (
                    <p className="field-error">{error}</p>
                  )}

                  <div className="edit-actions">
                    <button
                      type="button"
                      className="button button-dark small-button"
                      onClick={cancelEdit}
                      disabled={saving}
                    >
                      <X size={15} />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="button button-primary small-button"
                      disabled={saving}
                    >
                      <Save size={15} />
                      {saving ? 'Saving...' : 'Save changes'}
                    </button>
                  </div>
                </form>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

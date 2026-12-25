
import { useState, useEffect } from 'react';
import {
  Plus,
  Receipt,
  IndianRupee,
  UserRound,
  Users,
  Check
} from 'lucide-react';

export default function ExpenseForm({ members, onAdd }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [participants, setParticipants] = useState([]);
  const [customSplit, setCustomSplit] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!members.some((member) => member.id === paidBy)) {
      setPaidBy(members[0]?.id || '');
    }
  }, [members, paidBy]);

  async function submit(event) {
    event.preventDefault();

    if (submitting) return;

    const numericAmount = Number(amount);

    if (!description.trim()) {
      return setError('Please enter an expense description.');
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return setError('Enter an amount greater than zero.');
    }

    if (!members.some((member) => member.id === paidBy)) {
      return setError('Please select who paid.');
    }

    const selected = customSplit
      ? participants
      : members.map((member) => member.id);

    if (!selected.length) {
      return setError('Select at least one person to share this expense.');
    }

    setSubmitting(true);
    setError('');

    try {
      await onAdd({
        description: description.trim(),
        amount: Math.round(numericAmount * 100) / 100,
        paidBy,
        participants: selected
      });

      setDescription('');
      setAmount('');
      setCustomSplit(false);
      setParticipants([]);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to add expense.');
    } finally {
      setSubmitting(false);
    }
  }

  function toggleParticipant(id) {
    setParticipants((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id]
    );
  }

  return (
    <section className="panel expense-form-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">ADD SOMETHING NEW</span>
          <h2>Add an expense</h2>
        </div>

        <span className="heading-icon">
          <Receipt size={19} />
        </span>
      </div>

      {members.length < 2 ? (
        <div className="notice">
          <Users size={18} />
          Add at least 2 group members before recording an expense.
        </div>
      ) : (
        <form onSubmit={submit} className="expense-form">
          <label className="form-field full-field">
            <span>What was it for?</span>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Dinner, groceries, cab ride"
              maxLength={70}
              disabled={submitting}
            />
          </label>

          <div className="form-grid">
            <label className="form-field">
              <span>Amount (₹)</span>
              <div className="amount-input">
                <IndianRupee size={17} />
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  disabled={submitting}
                />
              </div>
            </label>

            <label className="form-field">
              <span>Paid by</span>
              <div className="select-wrapper">
                <UserRound size={16} />
                <select
                  value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                  disabled={submitting}
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </label>
          </div>

          <div className="split-control">
            <div className="split-heading">
              <div>
                <span className="split-title">Split expense</span>
                <p className="field-hint">
                  Decide who should share this payment.
                </p>
              </div>

              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={customSplit}
                  disabled={submitting}
                  onChange={(e) => {
                    setCustomSplit(e.target.checked);
                    setParticipants([]);
                  }}
                />
                <span className="toggle-ui" />
              </label>
            </div>

            {customSplit ? (
              <div className="participant-list">
                {members.map((m) => (
                  <label className="check-chip" key={m.id}>
                    <input
                      type="checkbox"
                      checked={participants.includes(m.id)}
                      disabled={submitting}
                      onChange={() => toggleParticipant(m.id)}
                    />
                    <span className="participant-check">
                      {participants.includes(m.id) && <Check size={12} />}
                    </span>
                    {m.name}
                  </label>
                ))}
              </div>
            ) : (
              <div className="equal-split-info">
                <Users size={16} />
                <span>
                  Split equally between all {members.length} members.
                </span>
              </div>
            )}
          </div>

          {error && <p className="field-error">{error}</p>}

          <button
            className="button button-primary submit-expense"
            type="submit"
            disabled={submitting}
          >
            <Plus size={17} />
            {submitting ? 'Adding...' : 'Add expense'}
          </button>
        </form>
      )}
    </section>
  );
}

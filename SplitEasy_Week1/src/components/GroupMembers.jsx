
import { useState } from 'react';
import { Plus, Users, X, UserPlus } from 'lucide-react';

const colors = [
  '#dceafe',
  '#fce7d5',
  '#e8e1ff',
  '#d8f3e8',
  '#ffe4ec',
  '#f4edcf'
];

export default function GroupMembers({ members, onAdd, onRemove }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [removingId, setRemovingId] = useState('');

  async function submit(event) {
    event.preventDefault();

    if (adding) return;

    setAdding(true);
    setError('');

    try {
      const result = await onAdd(name);

      if (result?.ok) {
        setName('');
      } else {
        setError(result?.message || 'Could not add person.');
      }
    } catch (err) {
      setError(err.message || 'Could not add person.');
    } finally {
      setAdding(false);
    }
  }

  async function handleRemove(id) {
    if (removingId) return;

    setRemovingId(id);

    try {
      await onRemove(id);
    } catch (err) {
      setError(err.message || 'Could not remove person.');
    } finally {
      setRemovingId('');
    }
  }

  return (
    <section className="panel members-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">YOUR PEOPLE</span>
          <h2>Group members</h2>
        </div>

        <span className="count-badge">
          <Users size={14} />
          {members.length}/6
        </span>
      </div>

      <div className="member-list">
        {members.map((member, index) => (
          <div className="member-row" key={member.id}>
            <span
              className="avatar"
              style={{ background: colors[index % colors.length] }}
            >
              {member.name.trim().charAt(0).toUpperCase()}
            </span>

            <span className="member-name">{member.name}</span>

            <button
              className="icon-button remove-button"
              onClick={() => handleRemove(member.id)}
              aria-label={`Remove ${member.name}`}
              title="Remove member"
              type="button"
              disabled={Boolean(removingId)}
            >
              {removingId === member.id ? '...' : <X size={15} />}
            </button>
          </div>
        ))}

        {members.length === 0 && (
          <div className="empty-members">
            <span className="empty-members-icon">
              <UserPlus size={21} />
            </span>
            <p className="muted empty-small">
              Add at least two people to get started.
            </p>
          </div>
        )}
      </div>

      <form className="add-member-form" onSubmit={submit}>
        <input
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) setError('');
          }}
          placeholder="Add a person's name"
          aria-label="New member name"
          maxLength={30}
          disabled={adding}
        />

        <button
          className="button button-dark small-button"
          type="submit"
          disabled={members.length >= 6 || adding}
        >
          <Plus size={16} />
          {adding ? 'Adding...' : 'Add'}
        </button>
      </form>

      {error && <p className="field-error">{error}</p>}

      <p className="field-hint">
        Your group can have 2 to 6 people.
      </p>
    </section>
  );
}

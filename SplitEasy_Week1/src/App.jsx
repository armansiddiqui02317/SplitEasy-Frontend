
import { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  CircleDollarSign,
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import SummaryCard from './components/SummaryCard.jsx';
import GroupMembers from './components/GroupMembers.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import BalanceOverview from './components/BalanceOverview.jsx';

import {
  calculateSummary,
  formatCurrency
} from './utils/calculations.js';

import {
  getPeople,
  addPerson as createPerson,
  deletePerson as removePersonAPI,
  getExpenses,
  addExpense as createExpense,
  updateExpense as updateExpenseAPI,
  deleteExpense as removeExpenseAPI
} from './services/api.js';

export default function App() {
  const [data, setData] = useState({ members: [], expenses: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function formatExpense(expense, people) {
    return {
      id: expense._id,
      description: expense.description,
      amount: Number(expense.amount),
      paidBy: people.find((person) => person.name === expense.paidBy)?.id || '',
      participants: (expense.participants || [])
        .map((name) => people.find((person) => person.name === name)?.id)
        .filter(Boolean),
      createdAt: expense.date || expense.createdAt
    };
  }

  async function loadAppData() {
    try {
      setLoading(true);
      setError('');

      const [peopleResponse, expensesResponse] = await Promise.all([
        getPeople(),
        getExpenses()
      ]);

      const members = peopleResponse.map((person) => ({
        id: person._id,
        name: person.name
      }));

      const expenses = expensesResponse.map((expense) =>
        formatExpense(expense, members)
      );

      setData({ members, expenses });
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppData();
  }, []);

  const summary = useMemo(
    () => calculateSummary(data.members, data.expenses),
    [data]
  );

  const memberCount = data.members.length;

  async function addMember(name) {
    const clean = name.trim();

    if (!clean) {
      return { ok: false, message: 'Please enter a name.' };
    }

    if (memberCount >= 6) {
      return { ok: false, message: 'A group can have at most 6 members.' };
    }

    if (data.members.some((m) => m.name.toLowerCase() === clean.toLowerCase())) {
      return { ok: false, message: 'That name is already in the group.' };
    }

    try {
      const person = await createPerson(clean);

      setData((current) => ({
        ...current,
        members: [...current.members, { id: person._id, name: person.name }]
      }));

      setError('');
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.message || 'Failed to add person.'
      };
    }
  }

  async function removeMember(id) {
    if (data.members.length <= 2) {
      window.alert('A group must have at least 2 members.');
      return;
    }

    const confirmed = window.confirm(
      'Delete this person and their related expenses?'
    );

    if (!confirmed) return;

    try {
      await removePersonAPI(id);

      setData((current) => {
        const members = current.members.filter((m) => m.id !== id);

        const expenses = current.expenses
          .filter((e) => e.paidBy !== id)
          .map((e) => ({
            ...e,
            participants: e.participants.filter(
              (participantId) => participantId !== id
            )
          }));

        return { members, expenses };
      });

      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function addExpense(expense) {
    try {
      const paidByPerson = data.members.find(
        (member) => member.id === expense.paidBy
      );

      if (!paidByPerson) {
        throw new Error('Please select who paid.');
      }

      const participantNames = expense.participants
        .map((id) => data.members.find((member) => member.id === id)?.name)
        .filter(Boolean);

      const savedExpense = await createExpense({
        description: expense.description,
        amount: expense.amount,
        paidBy: paidByPerson.name,
        participants: participantNames
      });

      const formattedExpense = formatExpense(savedExpense, data.members);

      setData((current) => ({
        ...current,
        expenses: [...current.expenses, formattedExpense]
      }));

      setError('');
      return { ok: true };
    } catch (err) {
      setError(err.message || 'Failed to add expense.');
      throw err;
    }
  }

  async function updateExpense(id, expense) {
    try {
      const paidByPerson = data.members.find(
        (member) => member.id === expense.paidBy
      );

      if (!paidByPerson) {
        throw new Error('Please select who paid.');
      }

      const participantNames = expense.participants
        .map((participantId) =>
          data.members.find((member) => member.id === participantId)?.name
        )
        .filter(Boolean);

      const updatedExpense = await updateExpenseAPI(id, {
        description: expense.description,
        amount: expense.amount,
        paidBy: paidByPerson.name,
        participants: participantNames
      });

      const formattedExpense = formatExpense(updatedExpense, data.members);

      setData((current) => ({
        ...current,
        expenses: current.expenses.map((item) =>
          item.id === id ? formattedExpense : item
        )
      }));

      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update expense.');
      throw err;
    }
  }

  async function deleteExpense(id) {
    try {
      await removeExpenseAPI(id);

      setData((current) => ({
        ...current,
        expenses: current.expenses.filter((expense) => expense.id !== id)
      }));

      setError('');
    } catch (err) {
      setError(err.message || 'Failed to delete expense.');
    }
  }

  return (
    <div id="top" className="app-shell">
      <Navbar />

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <div className="welcome-kicker">
              <Sparkles size={14} /> SHARED SPENDING, SIMPLIFIED
            </div>

            <h1>
              Good plans start<br className="mobile-break" /> with{' '}
              <span>clear splits.</span>
            </h1>

            <p>Keep the group together and the money stuff simple.</p>
          </div>
        </section>

        {error && (
          <div className="sample-banner">
            <AlertCircle size={17} />
            <span>{error}</span>

            <button
              type="button"
              onClick={loadAppData}
              className="icon-button"
              title="Retry loading data"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="empty-state">
            <p>Loading your group data...</p>
          </div>
        ) : (
          <>
            <section className="summary-grid" aria-label="Expense summary">
              <SummaryCard
                label="Total spent"
                value={formatCurrency(summary.total)}
                helper="Across all group expenses"
                icon="money"
              />

              <SummaryCard
                label="Group members"
                value={memberCount}
                helper="People in this group"
                icon="people"
              />

              <SummaryCard
                label="Equal share"
                value={formatCurrency(
                  memberCount ? summary.total / memberCount : 0
                )}
                helper="Average per person"
                icon="up"
              />
            </section>

            <div className="content-grid">
              <div className="left-column">
                <GroupMembers
                  members={data.members}
                  onAdd={addMember}
                  onRemove={removeMember}
                />

                <ExpenseForm
                  members={data.members}
                  onAdd={addExpense}
                />

                <ExpenseList
                  expenses={data.expenses}
                  members={data.members}
                  onDelete={deleteExpense}
                  onUpdate={updateExpense}
                />
              </div>

              <div className="right-column">
                <BalanceOverview balances={summary.balances} />

                <section className="tip-card" id="how-it-works">
                  <div className="tip-icon">
                    <CircleDollarSign size={20} />
                  </div>

                  <div>
                    <strong>Splitting made simple</strong>

                    <p>
                      Each expense is shared between its selected participants.
                      Your balances update automatically as the group adds or
                      removes expenses.
                    </p>

                    <a href="#top">
                      Back to overview <ArrowUpRight size={13} />
                    </a>
                  </div>
                </section>
              </div>
            </div>
          </>
        )}

        <footer className="footer">
          <span>
            split<span>easy</span>
          </span>

          <span>Made for better group plans.</span>
          <span>WEEK 2 · FULL STACK</span>
        </footer>
      </main>
    </div>
  );
}

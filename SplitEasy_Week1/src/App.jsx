import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, CircleDollarSign, RotateCcw, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import SummaryCard from './components/SummaryCard.jsx';
import GroupMembers from './components/GroupMembers.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import BalanceOverview from './components/BalanceOverview.jsx';
import { calculateSummary, formatCurrency } from './utils/calculations.js';
import { clearData, loadData, saveData } from './utils/storage.js';

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const sample = {
  members: [
    { id: 'aman', name: 'Aman' },
    { id: 'riya', name: 'Riya' },
    { id: 'karan', name: 'Karan' }
  ],
  expenses: [
    { id: 'sample-1', description: 'Dinner', amount: 900, paidBy: 'aman', participants: ['aman', 'riya', 'karan'], createdAt: '2026-12-14T18:30:00.000Z' },
    { id: 'sample-2', description: 'Snacks', amount: 300, paidBy: 'riya', participants: ['aman', 'riya', 'karan'], createdAt: '2026-12-14T19:15:00.000Z' }
  ]
};

export default function App() {
  const [data, setData] = useState(() => loadData() || sample);
  const [showSample, setShowSample] = useState(() => !loadData());

  useEffect(() => { saveData(data); }, [data]);

  const summary = useMemo(() => calculateSummary(data.members, data.expenses), [data]);
  const memberCount = data.members.length;

  function addMember(name) {
    const clean = name.trim();
    if (!clean) return { ok: false, message: 'Please enter a name.' };
    if (memberCount >= 6) return { ok: false, message: 'A group can have at most 6 members.' };
    if (data.members.some((m) => m.name.toLowerCase() === clean.toLowerCase())) return { ok: false, message: 'That name is already in the group.' };
    setData((current) => ({ ...current, members: [...current.members, { id: makeId(), name: clean }] }));
    setShowSample(false);
    return { ok: true };
  }

  function removeMember(id) {
    if (data.members.length <= 2) return window.alert('A group must have at least 2 members.');
    if (data.expenses.some((e) => e.paidBy === id || e.participants?.includes(id))) return window.alert('This member is linked to an expense. Delete or edit those expenses first.');
    setData((current) => ({ ...current, members: current.members.filter((m) => m.id !== id) }));
  }

  function addExpense(expense) {
    setData((current) => ({ ...current, expenses: [...current.expenses, { ...expense, id: makeId(), createdAt: new Date().toISOString() }] }));
    setShowSample(false);
  }

  function deleteExpense(id) {
    setData((current) => ({ ...current, expenses: current.expenses.filter((e) => e.id !== id) }));
    setShowSample(false);
  }

  function resetDemo() {
    if (!window.confirm('Reset the group and restore the sample expenses?')) return;
    clearData();
    setData(sample);
    setShowSample(true);
  }

  return (
    <div id="top" className="app-shell">
      <Navbar />
      <main className="main-content">
        <section className="welcome-row">
          <div><div className="welcome-kicker"><Sparkles size={14} /> SHARED SPENDING, SIMPLIFIED</div><h1>Good plans start<br className="mobile-break" /> with <span>clear splits.</span></h1><p>Keep the group together and the money stuff simple.</p></div>
          <button className="reset-button" onClick={resetDemo}><RotateCcw size={15} /> Reset demo</button>
        </section>

        <section className="summary-grid" aria-label="Expense summary">
          <SummaryCard label="Total spent" value={formatCurrency(summary.total)} helper="Across all group expenses" icon="money" />
          <SummaryCard label="Group members" value={memberCount} helper="People in this group" icon="people" />
          <SummaryCard label="Equal share" value={formatCurrency(memberCount ? summary.total / memberCount : 0)} helper="Average per person" icon="up" />
        </section>

        {showSample && <div className="sample-banner"><CheckCircle2 size={17} /><span><strong>Sample data loaded.</strong> Explore the example, or reset it and start your own group.</span></div>}

        <div className="content-grid">
          <div className="left-column">
            <GroupMembers members={data.members} onAdd={addMember} onRemove={removeMember} />
            <ExpenseForm members={data.members} onAdd={addExpense} />
            <ExpenseList expenses={data.expenses} members={data.members} onDelete={deleteExpense} />
          </div>
          <div className="right-column">
            <BalanceOverview balances={summary.balances} />
            <section className="tip-card" id="how-it-works"><div className="tip-icon"><CircleDollarSign size={20} /></div><div><strong>Splitting made simple</strong><p>Each expense is shared between its selected participants. Your balances update automatically as the group adds or removes expenses.</p><a href="#top">Back to overview <ArrowUpRight size={13} /></a></div></section>
          </div>
        </div>
        <footer className="footer"><span>split<span>easy</span></span><span>Made for better group plans.</span><span>WEEK 1 · FRONTEND</span></footer>
      </main>
    </div>
  );
}
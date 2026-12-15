export function calculateSummary(members, expenses) {
  const paidByMember = Object.fromEntries(members.map((m) => [m.id, 0]));
  const owedByMember = Object.fromEntries(members.map((m) => [m.id, 0]));
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  for (const expense of expenses) {
    const amount = Number(expense.amount || 0);
    if (paidByMember[expense.paidBy] !== undefined) paidByMember[expense.paidBy] += amount;
    const participants = (expense.participants?.length ? expense.participants : members.map((m) => m.id))
      .filter((id) => owedByMember[id] !== undefined);
    if (participants.length) {
      const eachShare = amount / participants.length;
      participants.forEach((id) => { owedByMember[id] += eachShare; });
    }
  }

  const equalShare = members.length ? total / members.length : 0;
  const balances = members.map((member) => ({
    ...member,
    paid: paidByMember[member.id] || 0,
    share: owedByMember[member.id] || 0,
    balance: (paidByMember[member.id] || 0) - (owedByMember[member.id] || 0)
  }));

  return { total, equalShare, balances };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 2
  }).format(Number.isFinite(value) ? value : 0);
}
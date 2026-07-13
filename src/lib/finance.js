export const money = (value, currency = 'PEN') =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number(value || 0))

export function calculateMisioIndex({ income = 0, expenses = 0, debt = 0, savings = 0 }) {
  income = Number(income) || 0
  expenses = Number(expenses) || 0
  debt = Number(debt) || 0
  savings = Number(savings) || 0

  if (income <= 0) return 100

  const expenseRatio = Math.min(expenses / income, 1.5)
  const debtRatio = Math.min(debt / (income * 12), 2)
  const savingsMonths = savings / Math.max(expenses, 1)

  let score = expenseRatio * 45 + debtRatio * 30
  score += savingsMonths >= 3 ? 0 : savingsMonths >= 1 ? 12 : 25

  return Math.max(0, Math.min(100, Math.round(score)))
}

export function misioLevel(score) {
  if (score <= 30) return { label: 'Finanzas saludables', className: 'green', tone: 'Vas por buen camino.' }
  if (score <= 60) return { label: 'Cuidado: estás perdiendo control', className: 'yellow', tone: 'Tu situación es recuperable.' }
  if (score <= 80) return { label: 'Riesgo financiero alto', className: 'orange', tone: 'Necesitas un plan claro desde hoy.' }
  return { label: 'Nivel Misio: debes actuar', className: 'red', tone: 'Cada mes sin plan aumenta el costo.' }
}

export function payoffPlan(debts, extraPayment = 0, method = 'avalanche') {
  const items = debts
    .filter(d => Number(d.balance) > 0)
    .map(d => ({
      ...d,
      balance: Number(d.balance),
      rate: Number(d.rate || 0),
      min_payment: Number(d.min_payment || 0),
    }))

  items.sort((a, b) =>
    method === 'snowball' ? a.balance - b.balance : b.rate - a.rate
  )

  const rows = []
  let month = 0
  let totalInterest = 0
  const maxMonths = 600

  while (items.some(d => d.balance > 0.01) && month < maxMonths) {
    month += 1
    let pool = Number(extraPayment || 0)

    for (const debt of items) {
      if (debt.balance <= 0.01) continue
      const interest = debt.balance * (debt.rate / 100 / 12)
      debt.balance += interest
      totalInterest += interest
    }

    for (const debt of items) {
      if (debt.balance <= 0.01) continue
      const payment = Math.min(debt.balance, debt.min_payment)
      debt.balance -= payment
    }

    for (const debt of items) {
      if (pool <= 0 || debt.balance <= 0.01) continue
      const payment = Math.min(debt.balance, pool)
      debt.balance -= payment
      pool -= payment
    }

    rows.push({
      month,
      remaining: items.reduce((sum, d) => sum + Math.max(0, d.balance), 0),
    })
  }

  return {
    months: month,
    totalInterest,
    schedule: rows,
    orderedDebts: items,
    feasible: month < maxMonths,
  }
}

export function loanCalculation(amount, annualRate, months) {
  amount = Number(amount || 0)
  annualRate = Number(annualRate || 0)
  months = Number(months || 0)
  if (!amount || !months) return { payment: 0, total: 0, interest: 0 }
  const r = annualRate / 100 / 12
  const payment = r === 0
    ? amount / months
    : amount * (r * (1 + r) ** months) / ((1 + r) ** months - 1)
  const total = payment * months
  return { payment, total, interest: total - amount }
}

export function monthsToGoal(current, target, monthly) {
  current = Number(current || 0)
  target = Number(target || 0)
  monthly = Number(monthly || 0)
  if (target <= current) return 0
  if (monthly <= 0) return Infinity
  return Math.ceil((target - current) / monthly)
}

import Card from '../components/Card'
import { calculateMisioIndex, misioLevel, money } from '../lib/finance'
import { ArrowRight, CreditCard, PiggyBank, WalletCards } from 'lucide-react'

export default function Dashboard({ profile, debts, expenses, setPage }) {
  const monthlyExpenses = expenses
    .filter(e => new Date(e.spent_at).getMonth() === new Date().getMonth())
    .reduce((s, e) => s + Number(e.amount), 0)
  const totalDebt = debts.reduce((s, d) => s + Number(d.balance), 0)
  const score = calculateMisioIndex({
    income: profile?.monthly_income,
    expenses: profile?.monthly_expenses || monthlyExpenses,
    debt: totalDebt,
    savings: profile?.savings,
  })
  const level = misioLevel(score)

  return (
    <>
      <div className="page-title">
        <div><span className="eyebrow">TU PANEL FINANCIERO</span><h1>Hola, {profile?.full_name?.split(' ')[0] || 'bienvenido'}</h1></div>
      </div>

      <div className="hero-grid">
        <Card className="score-card">
          <span>Tu Índice Misio</span>
          <strong className={level.className}>{score}</strong>
          <p>{level.label}</p>
          <button onClick={() => setPage('diagnostico')}>Actualizar diagnóstico <ArrowRight size={17}/></button>
        </Card>

        <div className="metric-grid">
          <Card><WalletCards/><span>Ingreso mensual</span><strong>{money(profile?.monthly_income)}</strong></Card>
          <Card><CreditCard/><span>Deuda total</span><strong>{money(totalDebt)}</strong></Card>
          <Card><PiggyBank/><span>Ahorros</span><strong>{money(profile?.savings)}</strong></Card>
        </div>
      </div>

      <Card title="Empieza por aquí" subtitle="Completa estas acciones para construir tu plan.">
        <div className="action-list">
          <button onClick={() => setPage('diagnostico')}><span>1</span><div><strong>Completa tu diagnóstico</strong><small>Registra ingresos, gastos y ahorros.</small></div><ArrowRight/></button>
          <button onClick={() => setPage('deudas')}><span>2</span><div><strong>Agrega tus deudas</strong><small>Descubre cuál pagar primero.</small></div><ArrowRight/></button>
          <button onClick={() => setPage('compra')}><span>3</span><div><strong>Evalúa tu próxima compra</strong><small>Evita decisiones que retrasen tu libertad financiera.</small></div><ArrowRight/></button>
        </div>
      </Card>
    </>
  )
}

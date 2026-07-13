import Card from '../components/Card'
import { calculateMisioIndex, misioLevel, money, payoffPlan } from '../lib/finance'
import { ArrowRight, CreditCard, PiggyBank, WalletCards, CheckCircle2, Target, TrendingDown } from 'lucide-react'

export default function Dashboard({ profile, debts, expenses, setPage }) {
  const currency = profile?.currency || 'PEN'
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
  const available = Number(profile?.monthly_income || 0) - Number(profile?.monthly_expenses || 0)
  const plan = payoffPlan(debts, Math.max(0, available * .25), 'avalanche')
  const completed = [
    Number(profile?.monthly_income) > 0,
    debts.length > 0,
    expenses.length > 0,
  ].filter(Boolean).length

  return (
    <>
      <div className="page-title dashboard-title">
        <div><span className="eyebrow">TU PANEL FINANCIERO</span><h1>Hola, {profile?.full_name?.split(' ')[0] || 'bienvenido'}</h1><p>Este es tu avance para dejar de vivir al límite.</p></div>
        <button className="primary-btn" onClick={() => setPage('diagnostico')}>Actualizar datos</button>
      </div>

      <section className="dashboard-hero">
        <Card className="score-card premium">
          <div className="score-top"><span>Tu Índice Misio</span><small>Actualizado hoy</small></div>
          <strong className={level.className}>{score}</strong>
          <h3>{level.label}</h3>
          <p>{level.tone}</p>
          <button onClick={() => setPage('diagnostico')}>Ver radiografía completa <ArrowRight size={17}/></button>
        </Card>

        <Card className="freedom-card">
          <span className="eyebrow">TU RUTA FINANCIERA</span>
          <h2>{debts.length ? (plan.feasible ? `${plan.months} meses para salir de deudas` : 'Revisa tus pagos mínimos') : 'Agrega tus deudas para calcular tu ruta'}</h2>
          <p>{debts.length ? 'El cálculo usa el método avalancha y una parte de tu dinero disponible.' : 'Te mostraremos el orden recomendado y el tiempo estimado.'}</p>
          <div className="freedom-progress"><i style={{width: debts.length ? '22%' : '5%'}}/></div>
          <button onClick={() => setPage('deudas')}>{debts.length ? 'Mejorar mi plan' : 'Crear mi plan'} <ArrowRight size={17}/></button>
        </Card>
      </section>

      <div className="metric-grid v2">
        <Card><div className="metric-icon"><WalletCards/></div><span>Ingreso mensual</span><strong>{money(profile?.monthly_income, currency)}</strong><small>Base para tu presupuesto</small></Card>
        <Card><div className="metric-icon danger"><CreditCard/></div><span>Deuda total</span><strong>{money(totalDebt, currency)}</strong><small>{debts.length} obligaciones registradas</small></Card>
        <Card><div className="metric-icon"><PiggyBank/></div><span>Ahorros</span><strong>{money(profile?.savings, currency)}</strong><small>{Number(profile?.monthly_expenses) ? (Number(profile?.savings)/Number(profile?.monthly_expenses)).toFixed(1) : 0} meses de respaldo</small></Card>
        <Card><div className="metric-icon warning"><TrendingDown/></div><span>Disponible mensual</span><strong>{money(available, currency)}</strong><small>Después de gastos básicos</small></Card>
      </div>

      <div className="dashboard-bottom">
        <Card title="Tu plan de esta semana" subtitle="Completa estas acciones para mejorar tu Índice Misio.">
          <div className="weekly-plan">
            <button className={completed >= 1 ? 'done' : ''} onClick={() => setPage('diagnostico')}>
              {completed >= 1 ? <CheckCircle2/> : <span>1</span>}<div><strong>Completa tu diagnóstico</strong><small>Define ingresos, gastos y ahorros reales.</small></div><ArrowRight/>
            </button>
            <button className={completed >= 2 ? 'done' : ''} onClick={() => setPage('deudas')}>
              {completed >= 2 ? <CheckCircle2/> : <span>2</span>}<div><strong>Registra todas tus deudas</strong><small>Conoce cuál pagar primero.</small></div><ArrowRight/>
            </button>
            <button className={completed >= 3 ? 'done' : ''} onClick={() => setPage('gastos')}>
              {completed >= 3 ? <CheckCircle2/> : <span>3</span>}<div><strong>Registra 3 gastos</strong><small>Detecta las fugas de dinero.</small></div><ArrowRight/>
            </button>
          </div>
        </Card>

        <Card className="goal-card">
          <div className="goal-card-icon"><Target/></div>
          <span className="eyebrow">OBJETIVO PRINCIPAL</span>
          <h2>{goalLabel(profile?.financial_goal)}</h2>
          <p>{profile?.main_concern || 'Completa tu diagnóstico para personalizar este espacio.'}</p>
          <button onClick={() => setPage('ahorro')}>Trabajar en mi meta <ArrowRight size={17}/></button>
        </Card>
      </div>
    </>
  )
}

function goalLabel(goal) {
  return ({
    debt: 'Salir de deudas',
    emergency: 'Crear un fondo de emergencia',
    save: 'Ahorrar para una meta',
    invest: 'Empezar a invertir',
  })[goal] || 'Ordenar mis finanzas'
}

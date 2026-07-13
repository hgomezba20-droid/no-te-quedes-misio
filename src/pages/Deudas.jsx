import { useMemo, useState } from 'react'
import Card from '../components/Card'
import { money, payoffPlan } from '../lib/finance'
import { Trash2 } from 'lucide-react'

export default function Deudas({ debts, addDebt, removeDebt }) {
  const [form, setForm] = useState({ name:'', balance:'', rate:'', min_payment:'' })
  const [extra, setExtra] = useState(0)
  const [method, setMethod] = useState('avalanche')
  const plan = useMemo(() => payoffPlan(debts, extra, method), [debts, extra, method])

  const submit = e => {
    e.preventDefault()
    addDebt(form)
    setForm({ name:'', balance:'', rate:'', min_payment:'' })
  }

  return (
    <>
      <div className="page-title"><div><span className="eyebrow">PLAN ANTIDEUDAS</span><h1>Sal de deudas</h1></div></div>
      <div className="two-cols">
        <Card title="Registra tus deudas">
          <form className="form-grid" onSubmit={submit}>
            <label className="full">Nombre de la deuda<input required placeholder="Ej. Tarjeta Banco X" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
            <label>Saldo pendiente<input required type="number" min="0.01" step="0.01" value={form.balance} onChange={e=>setForm({...form,balance:e.target.value})}/></label>
            <label>Tasa anual (%)<input required type="number" min="0" step="0.01" value={form.rate} onChange={e=>setForm({...form,rate:e.target.value})}/></label>
            <label>Pago mínimo<input required type="number" min="0" step="0.01" value={form.min_payment} onChange={e=>setForm({...form,min_payment:e.target.value})}/></label>
            <button className="primary-btn full">Agregar deuda</button>
          </form>
          <div className="debt-list">
            {debts.map(d => <div key={d.id}><div><strong>{d.name}</strong><span>{money(d.balance)} · {d.rate}% anual</span></div><button className="icon-btn danger" onClick={()=>removeDebt(d.id)}><Trash2 size={18}/></button></div>)}
            {!debts.length && <p className="empty">Todavía no has registrado deudas.</p>}
          </div>
        </Card>

        <Card title="Tu estrategia">
          <div className="form-grid compact">
            <label>Dinero adicional mensual<input type="number" min="0" value={extra} onChange={e=>setExtra(e.target.value)}/></label>
            <label>Método<select value={method} onChange={e=>setMethod(e.target.value)}><option value="avalanche">Avalancha: mayor interés</option><option value="snowball">Bola de nieve: menor saldo</option></select></label>
          </div>
          {debts.length ? (
            <div className="plan-summary">
              <div><span>Tiempo estimado</span><strong>{plan.feasible ? `${plan.months} meses` : 'Revisa tus pagos'}</strong></div>
              <div><span>Intereses estimados</span><strong>{money(plan.totalInterest)}</strong></div>
              <h3>Orden recomendado</h3>
              <ol>{[...debts].sort((a,b)=>method==='snowball'?a.balance-b.balance:b.rate-a.rate).map(d=><li key={d.id}><span>{d.name}</span><strong>{method==='snowball'?money(d.balance):`${d.rate}%`}</strong></li>)}</ol>
            </div>
          ) : <p className="empty">Agrega tus deudas para generar el plan.</p>}
        </Card>
      </div>
    </>
  )
}

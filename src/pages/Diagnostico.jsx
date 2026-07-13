import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { calculateMisioIndex, misioLevel, money } from '../lib/finance'

export default function Diagnostico({ profile, debts, onSave }) {
  const currency = profile?.currency || 'PEN'
  const [form, setForm] = useState({ full_name:'', monthly_income:'', monthly_expenses:'', savings:'' })
  useEffect(() => setForm({
    full_name: profile?.full_name || '',
    monthly_income: profile?.monthly_income || '',
    monthly_expenses: profile?.monthly_expenses || '',
    savings: profile?.savings || '',
  }), [profile])

  const totalDebt = debts.reduce((s,d)=>s+Number(d.balance),0)
  const score = calculateMisioIndex({income:form.monthly_income,expenses:form.monthly_expenses,debt:totalDebt,savings:form.savings})
  const level = misioLevel(score)
  const available = Number(form.monthly_income||0)-Number(form.monthly_expenses||0)

  return <>
    <div className="page-title"><div><span className="eyebrow">RADIOGRAFÍA FINANCIERA</span><h1>Mi diagnóstico</h1><p>Actualiza tus datos cuando cambie tu situación.</p></div></div>
    <div className="two-cols">
      <Card title="Tus datos mensuales" subtitle="Usa valores promedio y sé lo más realista posible.">
        <form className="form-grid" onSubmit={e=>{e.preventDefault();onSave(form)}}>
          <label className="full">Nombre<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></label>
          <label>Ingreso neto<input required type="number" min="0" step="0.01" value={form.monthly_income} onChange={e=>setForm({...form,monthly_income:e.target.value})}/></label>
          <label>Gastos mensuales<input required type="number" min="0" step="0.01" value={form.monthly_expenses} onChange={e=>setForm({...form,monthly_expenses:e.target.value})}/></label>
          <label>Ahorros actuales<input type="number" min="0" step="0.01" value={form.savings} onChange={e=>setForm({...form,savings:e.target.value})}/></label>
          <label>Deuda registrada<input disabled value={totalDebt}/></label>
          <button className="primary-btn full">Guardar diagnóstico</button>
        </form>
      </Card>
      <Card className="result-panel" title="Tu resultado">
        <div className={`score-ring ${level.className}`}><strong>{score}</strong><span>/100</span></div>
        <h3>{level.label}</h3><p>{level.tone}</p>
        <div className="result-lines">
          <div><span>Dinero disponible al mes</span><strong>{money(available,currency)}</strong></div>
          <div><span>Deuda total registrada</span><strong>{money(totalDebt,currency)}</strong></div>
          <div><span>Fondo de emergencia</span><strong>{Number(form.monthly_expenses)?(Number(form.savings)/Number(form.monthly_expenses)).toFixed(1):0} meses</strong></div>
        </div>
        <p className="disclaimer">Este diagnóstico es educativo y no reemplaza asesoría financiera profesional.</p>
      </Card>
    </div>
  </>
}

import { useMemo, useState } from 'react'
import Card from '../components/Card'
import { money } from '../lib/finance'

export default function Gastos({ expenses, addExpense, removeExpense }) {
  const [form,setForm]=useState({description:'',amount:'',category:'Alimentación',spent_at:new Date().toISOString().slice(0,10)})
  const submit=e=>{e.preventDefault();addExpense(form);setForm({...form,description:'',amount:''})}
  const totals=useMemo(()=>expenses.reduce((a,e)=>{a[e.category]=(a[e.category]||0)+Number(e.amount);return a},{}),[expenses])
  const total=Object.values(totals).reduce((a,b)=>a+b,0)

  return (
    <>
      <div className="page-title"><div><span className="eyebrow">CONTROL DIARIO</span><h1>Mis gastos</h1></div></div>
      <div className="two-cols">
        <Card title="Registrar gasto">
          <form className="form-grid" onSubmit={submit}>
            <label className="full">Descripción<input required value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
            <label>Monto<input required type="number" min="0.01" step="0.01" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
            <label>Categoría<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Alimentación','Transporte','Vivienda','Salud','Deudas','Entretenimiento','Compras','Otros'].map(x=><option key={x}>{x}</option>)}</select></label>
            <label className="full">Fecha<input type="date" value={form.spent_at} onChange={e=>setForm({...form,spent_at:e.target.value})}/></label>
            <button className="primary-btn full">Agregar gasto</button>
          </form>
        </Card>
        <Card title={`Total registrado: ${money(total)}`}>
          <div className="category-list">{Object.entries(totals).sort((a,b)=>b[1]-a[1]).map(([name,value])=><div key={name}><span>{name}</span><strong>{money(value)}</strong></div>)}</div>
          <div className="expense-list">{expenses.slice(0,12).map(e=><div key={e.id}><div><strong>{e.description}</strong><small>{e.category} · {e.spent_at}</small></div><span>{money(e.amount)} <button onClick={()=>removeExpense(e.id)}>×</button></span></div>)}</div>
          {!expenses.length&&<p className="empty">Registra tu primer gasto.</p>}
        </Card>
      </div>
    </>
  )
}

import { useState } from 'react'
import Card from '../components/Card'
import { money } from '../lib/finance'

export default function Ahorro({ goals, addGoal, removeGoal }) {
  const [form,setForm]=useState({name:'',target_amount:'',current_amount:'',target_date:''})
  const submit=e=>{e.preventDefault();addGoal(form);setForm({name:'',target_amount:'',current_amount:'',target_date:''})}

  return (
    <>
      <div className="page-title"><div><span className="eyebrow">OBJETIVOS</span><h1>Metas de ahorro</h1></div></div>
      <div className="two-cols">
        <Card title="Crea una meta">
          <form className="form-grid" onSubmit={submit}>
            <label className="full">Nombre<input required placeholder="Ej. Fondo de emergencia" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
            <label>Monto objetivo<input required type="number" min="1" value={form.target_amount} onChange={e=>setForm({...form,target_amount:e.target.value})}/></label>
            <label>Ya tengo<input type="number" min="0" value={form.current_amount} onChange={e=>setForm({...form,current_amount:e.target.value})}/></label>
            <label className="full">Fecha objetivo<input required type="date" value={form.target_date} onChange={e=>setForm({...form,target_date:e.target.value})}/></label>
            <button className="primary-btn full">Guardar meta</button>
          </form>
        </Card>
        <Card title="Mis metas">
          <div className="goal-list">
            {goals.map(g=>{
              const pct=Math.min(100,Math.round(Number(g.current_amount)/Number(g.target_amount)*100)||0)
              const months=Math.max(1,Math.ceil((new Date(g.target_date)-new Date())/(1000*60*60*24*30)))
              const monthly=Math.max(0,(Number(g.target_amount)-Number(g.current_amount))/months)
              return <div className="goal" key={g.id}><div className="goal-head"><strong>{g.name}</strong><button onClick={()=>removeGoal(g.id)}>Eliminar</button></div><div className="progress"><i style={{width:`${pct}%`}}/></div><small>{pct}% · Ahorra {money(monthly)} al mes durante {months} meses</small></div>
            })}
            {!goals.length&&<p className="empty">Todavía no tienes metas.</p>}
          </div>
        </Card>
      </div>
    </>
  )
}

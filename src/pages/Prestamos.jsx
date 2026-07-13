import { useState } from 'react'
import Card from '../components/Card'
import { loanCalculation, money } from '../lib/finance'

export default function Prestamos({ profile }) {
  const [form,setForm]=useState({amount:'',rate:'',months:'12'})
  const calc=loanCalculation(form.amount,form.rate,form.months)
  const income=Number(profile?.monthly_income||0)
  const ratio=income?calc.payment/income:0

  return (
    <>
      <div className="page-title"><div><span className="eyebrow">SIMULADOR</span><h1>¿Me alcanza para este préstamo?</h1></div></div>
      <div className="two-cols">
        <Card title="Datos del préstamo">
          <div className="form-grid">
            <label>Monto solicitado<input type="number" min="0" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
            <label>Tasa anual (%)<input type="number" min="0" value={form.rate} onChange={e=>setForm({...form,rate:e.target.value})}/></label>
            <label className="full">Número de cuotas<input type="number" min="1" value={form.months} onChange={e=>setForm({...form,months:e.target.value})}/></label>
          </div>
        </Card>
        <Card title="Resultado">
          <div className="big-number">{money(calc.payment)}<span>cuota mensual aproximada</span></div>
          <div className="result-lines">
            <div><span>Total pagado</span><strong>{money(calc.total)}</strong></div>
            <div><span>Intereses</span><strong>{money(calc.interest)}</strong></div>
            <div><span>Cuota / ingreso</span><strong>{(ratio*100).toFixed(1)}%</strong></div>
          </div>
          {calc.payment>0 && <div className={`notice ${ratio>0.3?'bad':'good'}`}>{ratio>0.3?'La cuota supera el 30% de tu ingreso. El préstamo representa un riesgo alto.':'La cuota está debajo del 30% de tu ingreso, pero revisa también tus demás deudas.'}</div>}
        </Card>
      </div>
    </>
  )
}

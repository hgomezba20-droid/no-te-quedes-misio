import { useState } from 'react'
import Card from '../components/Card'
import { money } from '../lib/finance'

export default function Compra({ profile, debts }) {
  const [price, setPrice] = useState('')
  const [cash, setCash] = useState(true)
  const available = Number(profile?.monthly_income || 0) - Number(profile?.monthly_expenses || 0)
  const debt = debts.reduce((s,d)=>s+Number(d.balance),0)
  const p = Number(price || 0)

  let status = 'neutral', title = 'Ingresa el precio', message = 'La app evaluará el impacto de esta compra.'
  if (p > 0) {
    if (available <= 0 || (debt > 0 && p > Math.max(available * .5, 100))) {
      status='red'; title='Mejor no la compres ahora'; message=`Esta compra equivale a ${available>0?(p/available).toFixed(1):'varios'} meses de tu dinero disponible.`
    } else if (p > available * .25) {
      status='yellow'; title='Puedes, pero con precaución'; message='La compra reducirá de forma importante tu margen mensual.'
    } else {
      status='green'; title='Compra financieramente manejable'; message='No parece comprometer tu presupuesto, siempre que no uses deuda cara.'
    }
  }

  return (
    <>
      <div className="page-title"><div><span className="eyebrow">DECISIÓN DE COMPRA</span><h1>¿Puedo comprar esto?</h1></div></div>
      <div className="two-cols">
        <Card title="Evalúa la compra">
          <div className="form-grid">
            <label className="full">Precio del producto<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)}/></label>
            <label className="full">Forma de pago<select value={cash?'cash':'credit'} onChange={e=>setCash(e.target.value==='cash')}><option value="cash">Al contado</option><option value="credit">Con tarjeta o préstamo</option></select></label>
          </div>
          <div className="result-lines">
            <div><span>Disponible mensual</span><strong>{money(available)}</strong></div>
            <div><span>Deuda actual</span><strong>{money(debt)}</strong></div>
          </div>
        </Card>
        <Card className={`decision ${status}`}>
          <div className="traffic-light"><i></i></div>
          <h2>{title}</h2><p>{message}</p>
          {!cash && p>0 && <div className="notice">Antes de financiar, revisa la tasa y el monto total que terminarás pagando.</div>}
        </Card>
      </div>
    </>
  )
}

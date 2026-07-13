import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Wallet, CreditCard, PiggyBank, Target } from 'lucide-react'
import { calculateMisioIndex, misioLevel, money } from '../lib/finance'

const countries = [
  ['PE', 'Perú', 'PEN'],
  ['MX', 'México', 'MXN'],
  ['CO', 'Colombia', 'COP'],
  ['CL', 'Chile', 'CLP'],
  ['AR', 'Argentina', 'ARS'],
  ['EC', 'Ecuador', 'USD'],
  ['BO', 'Bolivia', 'BOB'],
  ['DO', 'República Dominicana', 'DOP'],
  ['GT', 'Guatemala', 'GTQ'],
  ['CR', 'Costa Rica', 'CRC'],
  ['PA', 'Panamá', 'USD'],
  ['US', 'Estados Unidos', 'USD'],
]

const goals = [
  ['debt', 'Salir de deudas', 'Quiero dejar de pagar intereses y recuperar el control.'],
  ['emergency', 'Crear un fondo de emergencia', 'Quiero estar preparado para imprevistos.'],
  ['save', 'Ahorrar para una meta', 'Quiero comprar algo sin endeudarme.'],
  ['invest', 'Empezar a invertir', 'Quiero hacer crecer mi dinero.'],
]

const concerns = [
  'No llego a fin de mes',
  'Pago demasiadas deudas',
  'Compro por impulso',
  'No logro ahorrar',
  'No sé en qué se va mi dinero',
]

export default function Onboarding({ profile, onComplete }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    country: profile?.country || 'PE',
    currency: profile?.currency || 'PEN',
    monthly_income: profile?.monthly_income || '',
    monthly_expenses: profile?.monthly_expenses || '',
    savings: profile?.savings || '',
    estimated_debt: '',
    cards_count: profile?.cards_count || 0,
    financial_goal: profile?.financial_goal || 'debt',
    main_concern: profile?.main_concern || '',
  })

  const currency = form.currency || 'PEN'
  const score = useMemo(() => calculateMisioIndex({
    income: form.monthly_income,
    expenses: form.monthly_expenses,
    debt: form.estimated_debt,
    savings: form.savings,
  }), [form])
  const level = misioLevel(score)
  const available = Number(form.monthly_income || 0) - Number(form.monthly_expenses || 0)

  const chooseCountry = value => {
    const selected = countries.find(c => c[0] === value)
    setForm({ ...form, country: value, currency: selected?.[2] || 'PEN' })
  }

  const steps = [
    {
      title: '¿Dónde vives?',
      copy: 'Usaremos la moneda de tu país para personalizar tus resultados.',
      content: (
        <label className="onboarding-field">
          País
          <select value={form.country} onChange={e => chooseCountry(e.target.value)}>
            {countries.map(([code, name]) => <option value={code} key={code}>{name}</option>)}
          </select>
        </label>
      )
    },
    {
      title: '¿Cuánto dinero recibes al mes?',
      copy: 'Incluye sueldo, trabajos adicionales y otros ingresos frecuentes.',
      icon: <Wallet />,
      content: (
        <label className="onboarding-field big-input">
          Ingreso mensual
          <div className="money-input"><span>{currency}</span><input autoFocus type="number" min="0" value={form.monthly_income} onChange={e => setForm({...form, monthly_income:e.target.value})}/></div>
        </label>
      )
    },
    {
      title: '¿Cuánto gastas en un mes normal?',
      copy: 'Incluye vivienda, comida, transporte, servicios y pagos recurrentes.',
      content: (
        <label className="onboarding-field big-input">
          Gastos mensuales
          <div className="money-input"><span>{currency}</span><input autoFocus type="number" min="0" value={form.monthly_expenses} onChange={e => setForm({...form, monthly_expenses:e.target.value})}/></div>
        </label>
      )
    },
    {
      title: 'Hablemos de tus deudas',
      copy: 'No necesitas ser exacto todavía. Un estimado es suficiente para el diagnóstico inicial.',
      icon: <CreditCard />,
      content: (
        <div className="onboarding-stack">
          <label className="onboarding-field big-input">Deuda total aproximada
            <div className="money-input"><span>{currency}</span><input type="number" min="0" value={form.estimated_debt} onChange={e => setForm({...form, estimated_debt:e.target.value})}/></div>
          </label>
          <label className="onboarding-field">Número de tarjetas o préstamos
            <input type="number" min="0" max="30" value={form.cards_count} onChange={e => setForm({...form, cards_count:e.target.value})}/>
          </label>
        </div>
      )
    },
    {
      title: '¿Cuánto tienes ahorrado?',
      copy: 'Incluye dinero disponible para emergencias, no bienes ni inversiones difíciles de retirar.',
      icon: <PiggyBank />,
      content: (
        <label className="onboarding-field big-input">
          Ahorros actuales
          <div className="money-input"><span>{currency}</span><input autoFocus type="number" min="0" value={form.savings} onChange={e => setForm({...form, savings:e.target.value})}/></div>
        </label>
      )
    },
    {
      title: '¿Cuál es tu objetivo principal?',
      copy: 'Tu plan se organizará alrededor de esta prioridad.',
      icon: <Target />,
      content: (
        <div className="choice-grid">
          {goals.map(([value, title, desc]) => (
            <button type="button" className={form.financial_goal === value ? 'choice selected' : 'choice'} key={value} onClick={() => setForm({...form, financial_goal:value})}>
              <strong>{title}</strong><span>{desc}</span>{form.financial_goal === value && <Check size={18}/>}
            </button>
          ))}
        </div>
      )
    },
    {
      title: '¿Qué es lo que más te preocupa?',
      copy: 'Esto nos ayuda a darte recomendaciones más relevantes.',
      content: (
        <div className="concern-list">
          {concerns.map(value => (
            <button type="button" key={value} className={form.main_concern === value ? 'selected' : ''} onClick={() => setForm({...form, main_concern:value})}>
              {value}{form.main_concern === value && <Check size={18}/>}
            </button>
          ))}
        </div>
      )
    },
    {
      title: 'Tu radiografía financiera está lista',
      copy: 'Este es tu punto de partida. Ahora vamos a construir el plan.',
      content: (
        <div className="onboarding-result">
          <div className={`score-orbit ${level.className}`}><strong>{score}</strong><span>Índice Misio</span></div>
          <h3>{level.label}</h3>
          <p>{level.tone}</p>
          <div className="result-mini-grid">
            <div><span>Disponible al mes</span><strong>{money(available, currency)}</strong></div>
            <div><span>Deuda estimada</span><strong>{money(form.estimated_debt, currency)}</strong></div>
            <div><span>Respaldo actual</span><strong>{Number(form.monthly_expenses) ? (Number(form.savings)/Number(form.monthly_expenses)).toFixed(1) : 0} meses</strong></div>
          </div>
        </div>
      )
    }
  ]

  const current = steps[step]
  const canContinue = () => {
    if (step === 1) return Number(form.monthly_income) >= 0
    if (step === 2) return Number(form.monthly_expenses) >= 0
    if (step === 6) return Boolean(form.main_concern)
    return true
  }

  const next = async () => {
    if (step < steps.length - 1) setStep(step + 1)
    else await onComplete(form)
  }

  return (
    <div className="onboarding-page">
      <div className="onboarding-top">
        <div className="brand compact"><div className="brand-mark">N</div><div><strong>No Te Quedes</strong><span>Misio</span></div></div>
        <span>{step + 1} de {steps.length}</span>
      </div>
      <div className="progress-track"><i style={{width:`${((step+1)/steps.length)*100}%`}}/></div>

      <main className="onboarding-card">
        {current.icon && <div className="onboarding-icon">{current.icon}</div>}
        <h1>{current.title}</h1>
        <p>{current.copy}</p>
        <div className="onboarding-content">{current.content}</div>

        <div className="onboarding-actions">
          <button className="secondary-btn" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}><ArrowLeft size={18}/> Atrás</button>
          <button className="primary-btn" onClick={next} disabled={!canContinue()}>
            {step === steps.length - 1 ? 'Ver mi plan' : 'Continuar'} <ArrowRight size={18}/>
          </button>
        </div>
      </main>
    </div>
  )
}

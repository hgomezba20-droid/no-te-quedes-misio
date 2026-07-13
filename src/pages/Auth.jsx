import { useState } from 'react'
import { supabase, isConfigured } from '../lib/supabase'
import { ShieldCheck, TrendingUp, WalletCards } from 'lucide-react'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (!isConfigured) return setMessage('Configura las variables de Supabase en Netlify.')
    setBusy(true); setMessage('')
    try {
      if (mode === 'register') {
        const { error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { data: { full_name: form.name } },
        })
        if (error) throw error
        setMessage('Cuenta creada. Revisa tu correo para confirmar el acceso.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email, password: form.password,
        })
        if (error) throw error
      }
    } catch (err) {
      setMessage(err.message || 'No se pudo completar la operación.')
    } finally { setBusy(false) }
  }

  return (
    <div className="auth-page v2">
      <section className="auth-copy">
        <div className="brand auth-brand"><div className="brand-mark">N</div><div><strong>No Te Quedes</strong><span>Misio</span></div></div>
        <div className="eyebrow">TU DINERO, BAJO CONTROL</div>
        <h1>Descubre por qué nunca te alcanza el dinero.</h1>
        <p>En menos de 3 minutos obtén tu radiografía financiera y un plan para dejar de vivir al límite.</p>
        <div className="auth-benefits">
          <div><TrendingUp/><span><strong>Índice Misio</strong><small>Conoce tu nivel de riesgo financiero.</small></span></div>
          <div><WalletCards/><span><strong>Plan antideudas</strong><small>Descubre qué deuda pagar primero.</small></span></div>
          <div><ShieldCheck/><span><strong>Datos privados</strong><small>Tu información solo puede verla tu cuenta.</small></span></div>
        </div>
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={submit}>
          <span className="auth-kicker">{mode === 'login' ? 'BIENVENIDO DE NUEVO' : 'EMPIEZA HOY'}</span>
          <h2>{mode === 'login' ? 'Ingresa a tu cuenta' : 'Crea tu cuenta gratis'}</h2>
          <p>{mode === 'login' ? 'Continúa construyendo tu libertad financiera.' : 'Tu primer diagnóstico toma menos de 3 minutos.'}</p>
          {mode === 'register' && (
            <label>Nombre completo<input required name="name" value={form.name} onChange={update}/></label>
          )}
          <label>Correo electrónico<input required type="email" name="email" value={form.email} onChange={update}/></label>
          <label>Contraseña<input required minLength="6" type="password" name="password" value={form.password} onChange={update}/></label>
          {message && <div className="notice">{message}</div>}
          <button className="primary-btn auth-submit" disabled={busy}>
            {busy ? 'Procesando...' : mode === 'login' ? 'Ingresar' : 'Crear mi cuenta'}
          </button>
          <button type="button" className="text-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? '¿No tienes cuenta? Regístrate' : 'Ya tengo una cuenta'}
          </button>
          <small className="auth-legal">Al continuar aceptas el uso educativo de la herramienta. No reemplaza asesoría financiera profesional.</small>
        </form>
      </section>
    </div>
  )
}

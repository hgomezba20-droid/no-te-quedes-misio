import { useState } from 'react'
import { supabase, isConfigured } from '../lib/supabase'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (!isConfigured) return setMessage('Configura las variables de Supabase en el archivo .env.')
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
    <div className="auth-page">
      <div className="auth-copy">
        <div className="eyebrow">NO TE QUEDES MISIO</div>
        <h1>Deja de adivinar qué hacer con tu dinero.</h1>
        <p>Conoce tu Índice Misio, ordena tus deudas y toma mejores decisiones desde tu celular.</p>
        <div className="auth-points">
          <span>✓ Diagnóstico financiero</span>
          <span>✓ Plan personalizado de deudas</span>
          <span>✓ Simuladores de compra y préstamos</span>
        </div>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <h2>{mode === 'login' ? 'Ingresa a tu cuenta' : 'Crea tu cuenta'}</h2>
        <p>Tu información financiera permanece privada.</p>
        {mode === 'register' && (
          <label>Nombre completo<input required name="name" value={form.name} onChange={update}/></label>
        )}
        <label>Correo electrónico<input required type="email" name="email" value={form.email} onChange={update}/></label>
        <label>Contraseña<input required minLength="6" type="password" name="password" value={form.password} onChange={update}/></label>
        {message && <div className="notice">{message}</div>}
        <button className="primary-btn" disabled={busy}>
          {busy ? 'Procesando...' : mode === 'login' ? 'Ingresar' : 'Crear cuenta'}
        </button>
        <button type="button" className="text-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? '¿No tienes cuenta? Regístrate' : 'Ya tengo una cuenta'}
        </button>
      </form>
    </div>
  )
}

import {
  LayoutDashboard, Activity, CreditCard, ShoppingCart, Landmark,
  PiggyBank, ReceiptText, LogOut, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const items = [
  ['dashboard', 'Inicio', LayoutDashboard],
  ['diagnostico', 'Mi diagnóstico', Activity],
  ['deudas', 'Sal de deudas', CreditCard],
  ['compra', '¿Puedo comprar esto?', ShoppingCart],
  ['prestamos', 'Préstamos', Landmark],
  ['ahorro', 'Metas de ahorro', PiggyBank],
  ['gastos', 'Gastos diarios', ReceiptText],
]

export default function Layout({ page, setPage, onLogout, user, children }) {
  const [open, setOpen] = useState(false)
  const navigate = (id) => { setPage(id); setOpen(false) }

  return (
    <div className="app-shell">
      <header className="mobile-header">
        <button className="icon-btn" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <strong>No Te Quedes Misio</strong>
      </header>

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">N</div>
          <div><strong>No Te Quedes</strong><span>Misio</span></div>
        </div>
        <nav>
          {items.map(([id, label, Icon]) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}>
              <Icon size={19} /> {label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <small>{user?.email}</small>
          <button onClick={onLogout}><LogOut size={18}/> Cerrar sesión</button>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  )
}

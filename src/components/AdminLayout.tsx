import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
  Store,
  Utensils,
} from 'lucide-react'
import { buttonClassName } from './Button'
import { ADMIN_SESSION_KEY } from '../lib/auth'
import { useRestaurantStore } from '../hooks/useRestaurantStore'

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/pratos', label: 'Pratos', icon: Utensils },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ClipboardList },
  { to: '/admin/configuracoes', label: 'Configurações', icon: Settings },
]

export function AdminLayout() {
  const { settings } = useRestaurantStore()
  const navigate = useNavigate()

  const logout = () => {
    window.localStorage.removeItem(ADMIN_SESSION_KEY)
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-stone-200 bg-white px-4 py-5 lg:block">
        <Link to="/admin/dashboard" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-coal text-white">
            <Store className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Painel</p>
            <p className="font-extrabold leading-tight text-coal">{settings.name}</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition',
                    isActive
                      ? 'bg-coal text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-coal',
                  ].join(' ')
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="absolute bottom-5 left-4 right-4 space-y-2">
          <Link
            to="/"
            className={buttonClassName({ variant: 'outline', size: 'md', className: 'w-full' })}
          >
            Ver cardápio
          </Link>
          <button
            type="button"
            onClick={logout}
            className={buttonClassName({ variant: 'ghost', size: 'md', className: 'w-full' })}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <Link to="/admin/dashboard" className="flex items-center gap-2 font-extrabold text-coal">
              <Store className="h-5 w-5 text-ember" />
              Admin
            </Link>
            <button
              type="button"
              onClick={logout}
              className={buttonClassName({ variant: 'ghost', size: 'sm' })}
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
          <nav className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold',
                      isActive ? 'bg-coal text-white' : 'bg-stone-100 text-stone-600',
                    ].join(' ')
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

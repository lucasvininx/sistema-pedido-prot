import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { LockKeyhole, Store } from 'lucide-react'
import { Button } from '../../components/Button'
import { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_KEY } from '../../lib/auth'

const inputClass =
  'h-12 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-coal outline-none transition placeholder:text-stone-400 focus:border-ember focus:ring-2 focus:ring-ember/20'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      window.localStorage.setItem(ADMIN_SESSION_KEY, 'authenticated')
      navigate('/admin/dashboard')
      return
    }

    setError('E-mail ou senha inválidos.')
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#fffdf9] px-4 py-8">
      <main className="w-full max-w-md rounded-lg border border-stone-200 bg-white p-6 shadow-soft">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-ember text-white">
            <Store className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-coal">Acesso administrativo</h1>
          <p className="mt-1 text-sm text-stone-500">Brasa & Sabor Marmitaria</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="grid gap-2 text-sm font-semibold text-coal">
            E-mail
            <input
              className={inputClass}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@restaurante.com"
              type="email"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Senha
            <input
              className={inputClass}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="123456"
              type="password"
            />
          </label>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          <Button type="submit" size="lg" className="w-full">
            <LockKeyhole className="h-5 w-5" />
            Entrar
          </Button>
        </form>
      </main>
    </div>
  )
}

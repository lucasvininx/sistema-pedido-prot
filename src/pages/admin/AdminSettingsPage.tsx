import { useState, type FormEvent } from 'react'
import { Save, Settings } from 'lucide-react'
import { Button } from '../../components/Button'
import { useRestaurantStore } from '../../hooks/useRestaurantStore'

const inputClass =
  'h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-coal outline-none transition placeholder:text-stone-400 focus:border-ember focus:ring-2 focus:ring-ember/20'

export function AdminSettingsPage() {
  const { settings, updateSettings } = useRestaurantStore()
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateSettings(form)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ember">Restaurante</p>
        <h1 className="mt-1 text-2xl font-extrabold text-coal sm:text-3xl">Configurações</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
          Ajustes exibidos no cardápio e usados no cálculo do checkout.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-stone-200 bg-white p-5 shadow-panel">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-orange-50 text-ember">
            <Settings className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-coal">Dados comerciais</h2>
            <p className="text-sm text-stone-500">Informações mockadas para o protótipo.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Nome do restaurante
            <input
              className={inputClass}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            WhatsApp
            <input
              className={inputClass}
              value={form.whatsapp}
              onChange={(event) => setForm({ ...form, whatsapp: event.target.value })}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Horário de funcionamento
            <input
              className={inputClass}
              value={form.openingHours}
              onChange={(event) => setForm({ ...form, openingHours: event.target.value })}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Tempo médio de preparo
            <input
              className={inputClass}
              value={form.preparationTime}
              onChange={(event) => setForm({ ...form, preparationTime: event.target.value })}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Taxa de entrega
            <input
              className={inputClass}
              type="number"
              min="0"
              step="0.5"
              value={form.deliveryFee}
              onChange={(event) =>
                setForm({ ...form, deliveryFee: Number(event.target.value) || 0 })
              }
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-coal">
            Chave/API Mercado Pago
            <input
              className={inputClass}
              value={form.mercadoPagoKey}
              onChange={(event) => setForm({ ...form, mercadoPagoKey: event.target.value })}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" size="lg">
            <Save className="h-5 w-5" />
            Salvar configurações
          </Button>
          {saved && (
            <span className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Configurações salvas.
            </span>
          )}
        </div>
      </form>
    </div>
  )
}

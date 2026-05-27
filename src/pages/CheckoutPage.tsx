import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Loader2,
  MessageSquareText,
  Store,
  Truck,
  User,
} from 'lucide-react'
import { Button, buttonClassName } from '../components/Button'
import { CartSummary } from '../components/CartSummary'
import { Modal } from '../components/Modal'
import { formatCurrency } from '../lib/formatters'
import { paymentMethodLabels } from '../lib/labels'
import { useRestaurantStore } from '../hooks/useRestaurantStore'
import type { FulfillmentType, PaymentMethod } from '../types'

const inputClass =
  'h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-coal outline-none transition placeholder:text-stone-400 focus:border-ember focus:ring-2 focus:ring-ember/20'

const panelClass = 'rounded-lg border border-stone-200 bg-white p-5 shadow-panel sm:p-6'

type PaymentStage = 'idle' | 'redirecting' | 'approved'

export function CheckoutPage() {
  const { cartDetails, cartSubtotal, settings, createOrder } = useRestaurantStore()
  const navigate = useNavigate()
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [fulfillmentType, setFulfillmentType] = useState<FulfillmentType>('delivery')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [formError, setFormError] = useState('')
  const [paymentStage, setPaymentStage] = useState<PaymentStage>('idle')

  const deliveryFee = fulfillmentType === 'delivery' ? settings.deliveryFee : 0
  const total = cartSubtotal + deliveryFee

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    if (cartDetails.length === 0) {
      setFormError('Adicione pelo menos um item ao pedido.')
      return
    }

    if (!customerName.trim() || !phone.trim()) {
      setFormError('Informe nome e telefone para continuar.')
      return
    }

    if (fulfillmentType === 'delivery' && !address.trim()) {
      setFormError('Informe o endereço para entrega.')
      return
    }

    const customer = {
      name: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
    }

    if (paymentMethod === 'online') {
      setPaymentStage('redirecting')

      /*
       * Integração real Mercado Pago futura:
       * - Criar preferência de pagamento no backend com os itens do pedido.
       * - Redirecionar o cliente para o Checkout Pro usando a URL retornada.
       * - Receber webhook de confirmação de pagamento.
       * - Atualizar automaticamente paymentStatus e status do pedido.
       */
      window.setTimeout(() => {
        setPaymentStage('approved')
      }, 1300)

      window.setTimeout(() => {
        const order = createOrder({
          customer,
          notes,
          fulfillmentType,
          paymentMethod,
          paymentStatus: 'approved',
        })
        navigate(`/pedido-confirmado?pedido=${order.id}`)
      }, 2400)
      return
    }

    const order = createOrder({
      customer,
      notes,
      fulfillmentType,
      paymentMethod,
      paymentStatus: 'pending',
    })
    navigate(`/pedido-confirmado?pedido=${order.id}`)
  }

  if (cartDetails.length === 0) {
    return (
      <div className="min-h-screen bg-[#fbfaf7] px-4 py-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-stone-200 bg-white p-8 text-center shadow-panel">
          <Store className="mx-auto h-12 w-12 text-ember" />
          <h1 className="mt-4 text-3xl font-extrabold text-coal">Carrinho vazio</h1>
          <p className="mt-2 text-stone-600">Escolha os pratos do cardápio para continuar.</p>
          <Link
            to="/"
            className={buttonClassName({ variant: 'primary', size: 'lg', className: 'mt-6' })}
          >
            Voltar ao cardápio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600">
            <ArrowLeft className="h-4 w-4" />
            Cardápio
          </Link>
          <p className="text-sm font-semibold text-coal">{settings.name}</p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <section className={panelClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-orange-50 text-ember">
                <User className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ember">Checkout</p>
                <h1 className="text-2xl font-extrabold text-coal">Dados do pedido</h1>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-coal">
                Nome do cliente
                <input
                  className={inputClass}
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Ex.: Ana Souza"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-coal">
                Telefone / WhatsApp
                <input
                  className={inputClass}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="(11) 99999-9999"
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold text-coal">
                Endereço
                <input
                  className={inputClass}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Rua, número, bairro e complemento"
                  disabled={fulfillmentType === 'pickup'}
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-coal">
                Observações
                <textarea
                  className="min-h-28 w-full resize-y rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm text-coal outline-none transition placeholder:text-stone-400 focus:border-ember focus:ring-2 focus:ring-ember/20"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: tirar cebola, molho separado, ponto da carne..."
                />
              </label>
            </div>
          </section>

          <section className={panelClass}>
            <h2 className="text-lg font-extrabold text-coal">Entrega ou retirada</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                {
                  value: 'delivery' as const,
                  title: 'Entrega',
                  description: `Taxa de ${formatCurrency(settings.deliveryFee)}`,
                  icon: Truck,
                },
                {
                  value: 'pickup' as const,
                  title: 'Retirada',
                  description: 'Retirar no balcão',
                  icon: Store,
                },
              ].map((option) => {
                const Icon = option.icon
                const selected = fulfillmentType === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFulfillmentType(option.value)}
                    className={[
                      'flex min-h-20 items-center gap-3 rounded-lg border p-4 text-left transition',
                      selected
                        ? 'border-ember bg-orange-50 text-coal ring-1 ring-orange-100'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-ember',
                    ].join(' ')}
                  >
                    <Icon className="h-6 w-6 text-ember" />
                    <span>
                      <span className="block font-extrabold">{option.title}</span>
                      <span className="text-sm">{option.description}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className={panelClass}>
            <h2 className="text-lg font-extrabold text-coal">Forma de pagamento</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { value: 'cash' as const, icon: MessageSquareText },
                { value: 'online' as const, icon: CreditCard },
              ].map((option) => {
                const Icon = option.icon
                const selected = paymentMethod === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setPaymentMethod(option.value)}
                    className={[
                      'flex min-h-20 items-center gap-3 rounded-lg border p-4 text-left transition',
                      selected
                        ? 'border-ember bg-orange-50 text-coal ring-1 ring-orange-100'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-ember',
                    ].join(' ')}
                  >
                    <Icon className="h-6 w-6 text-ember" />
                    <span>
                      <span className="block font-extrabold">
                        {paymentMethodLabels[option.value]}
                      </span>
                      <span className="text-sm">
                        {option.value === 'online' ? 'Simulação visual' : 'Dinheiro, cartão ou Pix'}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {formError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {formError}
            </div>
          )}

          <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-panel lg:hidden">
            <div className="mb-3 flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            <div className="mb-3 flex justify-between text-stone-600">
              <span>Taxa</span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-xl font-extrabold text-coal">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Finalizar pedido
          </Button>
        </form>

        <div className="hidden lg:block">
          <div className="sticky top-6 space-y-4">
            <CartSummary showCheckoutButton={false} />
            <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-panel">
              <h2 className="text-lg font-extrabold text-coal">Total do checkout</h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>{fulfillmentType === 'delivery' ? 'Taxa de entrega' : 'Retirada'}</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-3 text-xl font-extrabold text-coal">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {paymentStage !== 'idle' && (
        <Modal title="Mercado Pago">
          <div className="grid place-items-center py-8 text-center">
            {paymentStage === 'redirecting' ? (
              <>
                <Loader2 className="h-14 w-14 animate-spin text-ember" />
                <h2 className="mt-5 text-2xl font-extrabold text-coal">
                  Redirecionando para Mercado Pago
                </h2>
                <p className="mt-2 max-w-sm text-stone-600">
                  Ambiente simulado para apresentação do fluxo de pagamento online.
                </p>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-16 w-16 text-emerald-600" />
                <h2 className="mt-5 text-2xl font-extrabold text-coal">
                  Pagamento aprovado com sucesso
                </h2>
                <p className="mt-2 max-w-sm text-stone-600">
                  Pedido confirmado e enviado para o painel administrativo.
                </p>
              </>
            )}
          </div>
        </Modal>
      )}
    </div>
  )
}

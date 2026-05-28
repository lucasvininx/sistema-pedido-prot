import { Link } from 'react-router-dom'
import { Clock, MapPin, Settings, ShieldCheck, ShoppingBag, Store, Timer } from 'lucide-react'
import { CartSummary } from '../components/CartSummary'
import { ProductCard } from '../components/ProductCard'
import { buttonClassName } from '../components/Button'
import { useRestaurantStore } from '../hooks/useRestaurantStore'

const heroImage =
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=82'

export function HomePage() {
  const { products, settings, cartCount, addToCart } = useRestaurantStore()
  const availableProducts = products.filter((product) => product.available).length

  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-coal text-white">
                <Store className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-extrabold text-coal sm:text-lg">
                  {settings.name}
                </p>
                <p className="hidden text-sm text-stone-500 sm:block">{settings.openingHours}</p>
              </div>
            </Link>

            <Link
              to="/checkout"
              className={buttonClassName({
                variant: 'secondary',
                size: 'md',
                className: 'relative shrink-0 sm:hidden',
              })}
            >
              <ShoppingBag className="h-4 w-4" />
              Pedido
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-saffron px-1 text-xs font-extrabold text-coal">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="grid grid-cols-[1fr_auto] gap-2 sm:flex sm:items-center">
            <Link
              to="/admin/login"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-coal shadow-sm transition hover:border-ember hover:text-ember"
            >
              <Settings className="h-4 w-4" />
              Área admin
            </Link>
            <Link
              to="/checkout"
              className={buttonClassName({
                variant: 'secondary',
                size: 'md',
                className: 'relative hidden shrink-0 sm:inline-flex',
              })}
            >
              <ShoppingBag className="h-4 w-4" />
              Pedido
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-saffron px-1 text-xs font-extrabold text-coal">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="relative min-h-[340px] overflow-hidden rounded-lg border border-stone-200 bg-coal text-white shadow-panel">
            <img
              src={heroImage}
              alt="Marmitas prontas para entrega"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-coal via-coal/80 to-coal/10" />
            <div className="relative flex min-h-[340px] max-w-3xl flex-col justify-end px-5 py-7 sm:px-8 lg:px-10">
              <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-100 ring-1 ring-white/20 sm:text-sm">
                <Clock className="h-4 w-4" />
                {settings.openingHours}
              </p>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
                {settings.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-stone-100">
                Marmitas bem servidas, preparo ágil e cardápio atualizado em tempo real para
                entrega ou retirada.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-sm text-stone-100">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 ring-1 ring-white/10">
                  <Timer className="h-4 w-4 text-saffron" />
                  {settings.preparationTime}
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 ring-1 ring-white/10">
                  <MapPin className="h-4 w-4 text-saffron" />
                  Entrega local
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 ring-1 ring-white/10">
                  <ShieldCheck className="h-4 w-4 text-saffron" />
                  {availableProducts} pratos online
                </span>
              </div>
              <a
                href="#cardapio"
                className={buttonClassName({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'mt-6 w-fit',
                })}
              >
                Ver cardápio
              </a>
            </div>
          </div>
        </section>

        <section
          id="cardapio"
          className="mx-auto grid max-w-7xl gap-6 px-4 pb-24 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8"
        >
          <div>
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-stone-200 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ember">
                  Cardápio do dia
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-coal sm:text-3xl">
                  Marmitas do dia
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-stone-600">
                Porções preparadas no dia, com acompanhamentos selecionados e opções para todos os
                estilos de almoço.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-24">
              <CartSummary compact />
            </div>
          </div>
        </section>
      </main>

      {cartCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white p-3 shadow-soft lg:hidden">
          <Link
            to="/checkout"
            className={buttonClassName({ variant: 'primary', size: 'lg', className: 'w-full' })}
          >
            <ShoppingBag className="h-5 w-5" />
            Ver pedido ({cartCount})
          </Link>
        </div>
      )}
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Clock, MapPin, ShieldCheck, ShoppingBag, Store, Timer } from 'lucide-react'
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
    <div className="min-h-screen bg-[#fffdf9]">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ember text-white">
              <Store className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-extrabold text-coal">{settings.name}</p>
              <p className="hidden text-sm text-stone-500 sm:block">{settings.openingHours}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/admin/login"
              className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-coal sm:inline-flex"
            >
              Admin
            </Link>
            <Link
              to="/checkout"
              className={buttonClassName({ variant: 'primary', size: 'md', className: 'relative' })}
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
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-lg bg-coal text-white shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-center px-5 py-8 sm:px-8 lg:px-10">
              <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-sm font-semibold text-amber-100 ring-1 ring-white/15">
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
              <div className="mt-6 grid gap-3 text-sm text-stone-100 sm:grid-cols-3">
                <span className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-saffron" />
                  {settings.preparationTime}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-saffron" />
                  Entrega local
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-saffron" />
                  {availableProducts} pratos online
                </span>
              </div>
            </div>
            <div className="relative min-h-72 bg-stone-800">
              <img
                src={heroImage}
                alt="Marmitas prontas para entrega"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-coal/25" />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-24 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase text-ember">Cardápio do dia</p>
                <h2 className="mt-1 text-3xl font-extrabold text-coal">Pratos disponíveis</h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-stone-600">
                Porções preparadas no dia, com acompanhamentos selecionados e opções para todos os
                estilos de almoço.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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

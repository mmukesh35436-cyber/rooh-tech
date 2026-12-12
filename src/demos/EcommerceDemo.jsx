
import { useState } from 'react'

const products = [
  { id: 1, name: 'Premium Sneakers', category: 'Fashion', price: 2499, icon: '👟', color: 'bg-orange-100' },
  { id: 2, name: 'Classic Handbag', category: 'Fashion', price: 1899, icon: '👜', color: 'bg-pink-100' },
  { id: 3, name: 'Smart Watch', category: 'Electronics', price: 3299, icon: '⌚', color: 'bg-blue-100' },
  { id: 4, name: 'Wireless Headphones', category: 'Electronics', price: 2199, icon: '🎧', color: 'bg-purple-100' },
  { id: 5, name: 'Luxury Perfume', category: 'Lifestyle', price: 1499, icon: '🧴', color: 'bg-amber-100' },
  { id: 6, name: 'Modern Sunglasses', category: 'Lifestyle', price: 999, icon: '🕶️', color: 'bg-green-100' },
]

function EcommerceDemo() {
  const [cart, setCart] = useState([])
  const [category, setCategory] = useState('All')
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = category === 'All'
    ? products
    : products.filter(product => product.category === category)

  const cartCount = cart.reduce((total, item) => total + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  const addToCart = (product) => {
    setCart(previous => {
      const found = previous.find(item => item.id === product.id)
      return found
        ? previous.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...previous, { ...product, qty: 1 }]
    })
  }

  const orderOnWhatsApp = () => {
    if (!cart.length) return

    const details = cart.map(item =>
      `${item.name} x ${item.qty} = ₹${item.price * item.qty}`
    ).join('\n')

    const message = `Hello ROOH TECH, I want to place a demo order:\n${details}\nTotal: ₹${total}`

    window.open(
      `https://wa.me/919151596308?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="bg-slate-950 px-4 py-2 text-center text-xs text-white">
        CONCEPT DEMO BY ROOH TECH — SAMPLE STORE, NOT A REAL SHOP
      </div>

      <header className="sticky top-0 z-40 border-b bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#home" className="text-2xl font-black tracking-tight">
            ROOH<span className="text-orange-500">.</span>TECH
          </a>

          <div className="hidden gap-7 text-sm font-semibold md:flex">
            <a href="#home">Home</a>
            <a href="#products">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
          >
            🛒 Cart ({cartCount})
          </button>
        </nav>
      </header>

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setCartOpen(false)}>
          <div
            className="ml-auto flex h-full w-full max-w-md flex-col bg-white p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className="text-2xl">×</button>
            </div>

            <div className="mt-7 flex-1 space-y-4 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-slate-500">Your cart is empty.</p>
              ) : cart.map(item => (
                <div key={item.id} className="flex items-center justify-between border-b pb-4">
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-sm text-slate-500">₹{item.price} × {item.qty}</p>
                  </div>
                  <button
                    onClick={() => setCart(previous =>
                      previous.filter(product => product.id !== item.id)
                    )}
                    className="text-sm font-bold text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t pt-5">
              <p className="mb-4 text-xl font-black">Total: ₹{total.toLocaleString('en-IN')}</p>
              <button
                onClick={orderOnWhatsApp}
                disabled={!cart.length}
                className="w-full rounded-xl bg-green-500 px-5 py-4 font-bold text-white disabled:opacity-40"
              >
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      <main>
        <section id="home" className="bg-gradient-to-br from-orange-50 via-white to-amber-100 px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="font-bold tracking-widest text-orange-600">
                MODERN ONLINE SHOPPING
              </p>
              <h1 className="mt-5 text-5xl font-black leading-tight md:text-6xl">
                Shop Your Style.
                <span className="block text-orange-500">Live Your Way.</span>
              </h1>
              <p className="mt-6 max-w-lg leading-8 text-slate-600">
                Discover a beautiful online shopping experience with modern
                products, easy navigation and a simple shopping cart.
              </p>
              <a href="#products" className="mt-9 inline-block rounded-full bg-slate-950 px-8 py-4 font-bold text-white">
                Explore Collection →
              </a>
            </div>

            <div className="rounded-3xl bg-orange-500 p-10 text-center text-white shadow-2xl">
              <div className="text-8xl">🛍️</div>
              <p className="mt-7 text-sm font-bold tracking-widest">NEW COLLECTION</p>
              <h2 className="mt-3 text-4xl font-black">Everything You Love.</h2>
              <p className="mt-4 text-orange-50">A modern store concept by ROOH TECH.</p>
            </div>
          </div>
        </section>

        <section id="products" className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <p className="font-bold tracking-widest text-orange-500">OUR COLLECTION</p>
            <h2 className="mt-3 text-4xl font-black">Explore Products</h2>

            <div className="mt-8 flex flex-wrap gap-3">
              {['All', 'Fashion', 'Electronics', 'Lifestyle'].map(item => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-3 text-sm font-bold ${
                    category === item
                      ? 'bg-slate-950 text-white'
                      : 'border border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map(product => (
                <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`flex h-56 items-center justify-center ${product.color}`}>
                    <span className="text-8xl">{product.icon}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                      {product.category}
                    </p>
                    <h3 className="mt-2 text-xl font-bold">{product.name}</h3>
                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-xl font-black">₹{product.price.toLocaleString('en-IN')}</p>
                      <button
                        onClick={() => addToCart(product)}
                        className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-orange-500"
                      >
                        Add to Cart +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-bold tracking-widest text-orange-500">ABOUT OUR STORE</p>
            <h2 className="mt-4 text-4xl font-black">A Better Shopping Experience.</h2>
            <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-600">
              This sample e-commerce website demonstrates product browsing,
              category filtering and cart interactions. It can be customized
              for a real business with payment and delivery integrations.
            </p>
          </div>
        </section>

        <section id="contact" className="px-6 py-20">
          <div className="mx-auto max-w-4xl rounded-3xl bg-slate-950 p-10 text-center text-white">
            <p className="font-bold tracking-widest text-orange-400">ROOH TECH DEMO</p>
            <h2 className="mt-4 text-4xl font-black">Want Your Own Online Store?</h2>
            <p className="mt-5 leading-7 text-slate-300">
              Contact ROOH TECH to build a customized e-commerce website for your business.
            </p>
            <a
              href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20an%20E-commerce%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-green-500 px-8 py-4 font-bold text-white"
            >
              Discuss Your Store on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-6 py-7 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} ROOH TECH · E-commerce Concept Demo
      </footer>
    </div>
  )
}

export default EcommerceDemo

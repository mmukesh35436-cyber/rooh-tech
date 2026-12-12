
import React from 'react'

function FinanceDemo() {
  const services = [
    { icon: '🏠', name: 'Home Loan', desc: 'A modern home-loan website concept.' },
    { icon: '💼', name: 'Business Loan', desc: 'A professional business-finance concept.' },
    { icon: '🚗', name: 'Car Loan', desc: 'A clean and responsive vehicle-finance concept.' },
    { icon: '👤', name: 'Personal Loan', desc: 'A simple personal-finance service layout.' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="bg-slate-950 px-5 py-2 text-center text-xs text-white">
        CONCEPT DEMO BY ROOH TECH — NOT A REAL LENDER
      </div>

      <header className="bg-white shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-black text-blue-900">
            ROOH<span className="text-amber-500">.</span>TECH
          </a>
          <div className="hidden gap-7 text-sm font-semibold md:flex">
            <a href="#home">Home</a>
            <a href="#services">Loans</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className="rounded-lg bg-blue-900 px-5 py-3 text-sm font-bold text-white">
            Get Started ↗
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="bg-gradient-to-br from-blue-950 to-blue-800 px-6 py-24 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-5 font-bold tracking-widest text-amber-400">
                SMART FINANCIAL WEBSITE CONCEPT
              </p>
              <h1 className="text-5xl font-black leading-tight md:text-6xl">
                Your Dreams.<br />
                Your Future.<br />
                <span className="text-amber-400">Your Finance.</span>
              </h1>
              <p className="mt-6 max-w-lg leading-8 text-blue-100">
                A modern finance website design created to help financial brands
                present their services professionally and build customer trust.
              </p>
              <a href="#services" className="mt-9 inline-block rounded-lg bg-amber-400 px-7 py-4 font-bold text-slate-950">
                Explore Services →
              </a>
            </div>

            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur">
              <p className="text-sm font-semibold text-amber-300">FINANCIAL WEBSITE PREVIEW</p>
              <h2 className="mt-5 text-3xl font-black">Finance made simple.</h2>
              <p className="mt-4 leading-7 text-blue-100">
                Clean design, clear information and a responsive customer experience.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/10 p-5">
                  <div className="text-3xl">🏡</div>
                  <p className="mt-3 font-bold">Home Finance</p>
                </div>
                <div className="rounded-xl bg-white/10 p-5">
                  <div className="text-3xl">💼</div>
                  <p className="mt-3 font-bold">Business Finance</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <p className="font-bold tracking-widest text-amber-600">OUR SERVICES</p>
            <h2 className="mt-3 text-4xl font-black">Financial Solutions</h2>
            <p className="mt-4 text-slate-500">A sample service section for a finance business website.</p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <article key={service.name} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-4xl">{service.icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{service.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{service.desc}</p>
                  <a href="#contact" className="mt-5 inline-block font-bold text-blue-800">
                    Enquire Now →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-blue-50 px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-bold tracking-widest text-amber-600">WHY THIS DESIGN?</p>
              <h2 className="mt-4 text-4xl font-black">Trust begins with a great website.</h2>
            </div>
            <p className="text-lg leading-8 text-slate-600">
              This concept demonstrates how a finance brand can showcase its
              services, explain its process and provide clear enquiry options.
              The design can be customized to suit a real client's business.
            </p>
          </div>
        </section>

        <section id="contact" className="px-6 py-20">
          <div className="mx-auto max-w-4xl rounded-3xl bg-blue-950 p-10 text-center text-white">
            <p className="font-bold tracking-widest text-amber-400">WEBSITE DESIGN DEMO</p>
            <h2 className="mt-4 text-4xl font-black">Want a website like this?</h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
              This is a sample design by ROOH TECH. Contact our team to discuss
              a customized finance website for your business.
            </p>
            <a
              href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20liked%20your%20Finance%20Website%20Demo."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-green-500 px-7 py-4 font-bold text-white"
            >
              Discuss This Website on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-6 py-7 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} FINPRO Concept · Demo designed by ROOH TECH
      </footer>
    </div>
  )
}

export default FinanceDemo

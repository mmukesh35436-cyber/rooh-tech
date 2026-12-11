
import { useState } from 'react'

const services = [
  { icon: '🌐', title: 'Business Websites', desc: 'Professional websites that build trust and grow your business.' },
  { icon: '🛒', title: 'E-commerce Stores', desc: 'Modern online stores to showcase and sell your products.' },
  { icon: '💳', title: 'Finance Websites', desc: 'Professional finance and consultancy website solutions.' },
  { icon: '🎨', title: 'Portfolio Websites', desc: 'Showcase your work, skills and brand with style.' },
  { icon: '📱', title: 'Responsive Design', desc: 'Beautiful experiences across mobile, tablet and desktop.' },
  { icon: '⚙️', title: 'Website Maintenance', desc: 'Updates, improvements and ongoing website support.' },
]

const projects = [
  { no: '01', title: 'Corporate Website', type: 'Business & Corporate', color: 'from-blue-500/30 to-cyan-400/5', icon: '🏢' },
  { no: '02', title: 'Finance Platform', type: 'Finance & Consultancy', color: 'from-violet-500/30 to-blue-400/5', icon: '📊' },
  { no: '03', title: 'Interior Studio', type: 'Creative & Portfolio', color: 'from-amber-500/30 to-orange-400/5', icon: '🏡' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', service: 'Business Website', message: '' })

  const submitForm = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Website enquiry from ' + form.name)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nMessage: ${form.message}`
    )
    window.location.href = `mailto:etechnworld2615@gmail.com?subject=${subject}&body=${body}`
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-[#080d18] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-2xl font-black tracking-tight">
            ROOH<span className="text-cyan-400">.</span>TECH
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="hover:text-cyan-400" href="#home">Home</a>
            <a className="hover:text-cyan-400" href="#services">Services</a>
            <a className="hover:text-cyan-400" href="#work">Portfolio</a>
            <a className="hover:text-cyan-400" href="#about">About</a>
            <a className="hover:text-cyan-400" href="#contact">Contact</a>
          </div>

          <a href="#contact" className="hidden rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 md:block">
            Let's Talk ↗
          </a>

          <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl md:hidden" aria-label="Toggle menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-white/10 bg-[#080d18] px-6 py-5 md:hidden">
            {['Home', 'Services', 'Work', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[110px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-36">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-4 py-2 text-xs font-semibold tracking-wider text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                DIGITAL SOLUTIONS THAT MOVE YOU FORWARD
              </div>

              <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
                We Build
                <span className="block text-cyan-400">Digital</span>
                Experiences.
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                We create modern, responsive and powerful websites that help businesses build their online presence and grow with confidence.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-full bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300">
                  Start Your Project ↗
                </a>
                <a href="#work" className="rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-300">
                  Explore Our Work
                </a>
              </div>

              <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8">
                <div><p className="text-2xl font-black">100%</p><p className="mt-1 text-xs text-slate-500">Responsive Design</p></div>
                <div><p className="text-2xl font-black">Modern</p><p className="mt-1 text-xs text-slate-500">Web Technologies</p></div>
                <div><p className="text-2xl font-black">Global</p><p className="mt-1 text-xs text-slate-500">Client Focus</p></div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 to-blue-600/10 blur-2xl" />
              <div className="relative rounded-3xl border border-white/10 bg-[#101a2b] p-5 shadow-2xl sm:p-8">
                <div className="flex items-center gap-2 border-b border-white/10 pb-5">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="ml-auto text-xs text-slate-500">roohtech.in / preview</span>
                </div>
                <div className="py-10 text-center">
                  <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 text-5xl">✦</div>
                  <p className="text-sm font-semibold tracking-[0.3em] text-cyan-300">ROOH TECH</p>
                  <h2 className="mt-5 text-3xl font-black">Ideas into Digital Reality.</h2>
                  <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-slate-400">Creative design. Clean code. Better experiences.</p>
                  <div className="mt-8 flex justify-center gap-3">
                    <span className="rounded-lg bg-cyan-400 px-5 py-3 text-xs font-bold text-slate-950">Explore</span>
                    <span className="rounded-lg border border-white/15 px-5 py-3 text-xs">Our Services</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center text-xs text-slate-400">
                  <div>⚡ Fast</div><div>✦ Modern</div><div>✓ Responsive</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-[#0d1524] px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">WHAT WE DO</p>
            <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-xl text-4xl font-black sm:text-5xl">Solutions for your digital growth.</h2>
              <p className="max-w-md leading-7 text-slate-400">From your first website to a complete online store, we help turn your ideas into reality.</p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="rounded-2xl border border-white/10 bg-[#111c2e] p-7 transition hover:-translate-y-2 hover:border-cyan-400/50">
                  <span className="text-4xl">{service.icon}</span>
                  <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{service.desc}</p>
                  <a href="#contact" className="mt-6 inline-block text-sm font-bold text-cyan-300">Discuss your project ↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">SELECTED CONCEPTS</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Our creative portfolio.</h2>
            <p className="mt-4 text-slate-400">Explore sample concepts created to demonstrate our design direction.</p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <article key={project.no} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111c2e]">
                  <div className={`flex h-56 items-center justify-center bg-gradient-to-br ${project.color}`}>
                    <span className="text-7xl transition duration-300 group-hover:scale-125">{project.icon}</span>
                    <span className="absolute ml-64 text-sm text-white/50">{project.no}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">{project.type}</p>
                    <h3 className="mt-3 text-xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">Demo concept · ROOH TECH</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#0d1524] px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">ABOUT ROOH TECH</p>
              <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">Technology with creativity. Design with purpose.</h2>
            </div>
            <div>
              <p className="text-lg leading-8 text-slate-400">ROOH TECH is a digital development brand focused on building useful, beautiful and responsive web experiences for businesses and individuals.</p>
              <p className="mt-5 leading-8 text-slate-400">Our approach is simple: understand your goals, design the right solution and build a website that represents your brand.</p>
              <a href="#contact" className="mt-8 inline-block font-bold text-cyan-300">Let's build something together ↗</a>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">GET IN TOUCH</p>
              <h2 className="mt-5 text-4xl font-black sm:text-5xl">Have a project in mind?</h2>
              <p className="mt-6 max-w-md leading-8 text-slate-400">Tell us what you want to build. Let's discuss a website that works for your business.</p>
              <div className="mt-10 space-y-5 text-slate-300">
                <p>✉️ Email: etechnworld2615@gmail.com</p>
                <p>📍 Serving clients in India & worldwide</p>
                <p>🌐 ROOH TECH · Digital Solutions</p>
              </div>
            </div>

            <form onSubmit={submitForm} className="rounded-3xl border border-white/10 bg-[#111c2e] p-7 sm:p-9">
              <label className="mb-2 block text-sm text-slate-300">Your Name</label>
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="mb-5 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 py-3 outline-none focus:border-cyan-400" placeholder="Enter your name" />

              <label className="mb-2 block text-sm text-slate-300">Email Address</label>
              <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="mb-5 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 py-3 outline-none focus:border-cyan-400" placeholder="you@example.com" />

              <label className="mb-2 block text-sm text-slate-300">Service Required</label>
              <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} className="mb-5 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 py-3 outline-none focus:border-cyan-400">
                {['Business Website', 'E-commerce Website', 'Finance Website', 'Portfolio Website', 'Other'].map(x => <option key={x}>{x}</option>)}
              </select>

              <label className="mb-2 block text-sm text-slate-300">Project Details</label>
              <textarea required rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="mb-6 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 py-3 outline-none focus:border-cyan-400" placeholder="Tell us about your project..." />

              <button className="w-full rounded-full bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300">Send Enquiry ↗</button>
              <p className="mt-3 text-xs text-slate-500">Email sending will work after the business email is configured in the code.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} ROOH TECH. All rights reserved.</p>
          <p>Built with creativity & technology.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

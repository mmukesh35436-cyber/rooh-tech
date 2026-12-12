
function InteriorDemo() {
  const projects = [
    { name: 'Luxury Living Room', type: 'Living Room', icon: '🛋️', color: 'from-amber-100 to-orange-200' },
    { name: 'Modern Bedroom', type: 'Bedroom', icon: '🛏️', color: 'from-stone-200 to-amber-100' },
    { name: 'Premium Kitchen', type: 'Kitchen', icon: '🍽️', color: 'from-slate-200 to-stone-300' },
    { name: 'Elegant Dining Space', type: 'Dining', icon: '🪑', color: 'from-orange-100 to-yellow-200' },
  ]

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-[#29251f]">
      <div className="bg-[#29251f] px-4 py-2 text-center text-xs tracking-widest text-white">
        CONCEPT DEMO BY ROOH TECH — SAMPLE INTERIOR STUDIO
      </div>

      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#f8f6f1]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-black tracking-widest">
            ROOH<span className="text-amber-700">.</span>TECH
          </a>
          <div className="hidden gap-7 text-sm font-semibold md:flex">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className="bg-[#29251f] px-5 py-3 text-sm font-bold text-white">
            Get In Touch ↗
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold tracking-[0.3em] text-amber-800">
                LUXURY INTERIOR DESIGN
              </p>
              <h1 className="mt-6 text-5xl font-light leading-tight md:text-7xl">
                Spaces That
                <span className="block font-black">Tell Your Story.</span>
              </h1>
              <p className="mt-7 max-w-lg leading-8 text-stone-600">
                Thoughtful interiors, timeless details and beautiful spaces
                designed around the way you live.
              </p>
              <a href="#projects" className="mt-9 inline-block bg-[#29251f] px-8 py-4 font-bold text-white">
                Explore Our Projects →
              </a>
            </div>

            <div className="flex min-h-[400px] items-center justify-center rounded-[2rem] bg-gradient-to-br from-amber-100 via-stone-200 to-orange-200 p-10">
              <div className="text-center">
                <div className="text-9xl">🏡</div>
                <p className="mt-8 text-sm font-bold tracking-[0.3em]">DESIGNED TO INSPIRE</p>
                <h2 className="mt-3 text-3xl font-black">Beautiful By Design.</h2>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#29251f] px-6 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-bold tracking-[0.3em] text-amber-400">OUR PHILOSOPHY</p>
              <h2 className="mt-5 text-4xl font-light leading-tight md:text-5xl">
                Design is not just how a space looks. It's how it feels.
              </h2>
            </div>
            <p className="leading-8 text-stone-300">
              This concept showcases how an interior design brand can present
              its design philosophy, featured spaces and consultation options
              through an elegant digital experience.
            </p>
          </div>
        </section>

        <section id="projects" className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold tracking-[0.3em] text-amber-800">SELECTED SPACES</p>
            <h2 className="mt-4 text-4xl font-black">Our Design Collection</h2>
            <p className="mt-4 text-stone-600">Explore sample concepts for beautiful modern homes.</p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {projects.map(project => (
                <article key={project.name} className="group overflow-hidden bg-white shadow-sm">
                  <div className={`flex h-64 items-center justify-center bg-gradient-to-br ${project.color}`}>
                    <span className="text-8xl transition duration-300 group-hover:scale-110">
                      {project.icon}
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold tracking-widest text-amber-800">
                      {project.type.toUpperCase()}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold">{project.name}</h3>
                    <a href="#contact" className="mt-5 inline-block text-sm font-bold">
                      Discuss a Similar Design →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eee9df] px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-bold tracking-[0.3em] text-amber-800">OUR SERVICES</p>
            <h2 className="mt-4 text-4xl font-black">From Vision to Reality.</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {['Home Interior', 'Space Planning', 'Custom Furniture'].map(item => (
                <div key={item} className="bg-white p-7 font-bold shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-20">
          <div className="mx-auto max-w-4xl bg-[#29251f] p-10 text-center text-white md:p-16">
            <p className="font-bold tracking-[0.3em] text-amber-400">LET'S CREATE TOGETHER</p>
            <h2 className="mt-5 text-4xl font-black">Ready to Transform Your Space?</h2>
            <p className="mt-5 leading-8 text-stone-300">
              This is a sample interior design website concept by ROOH TECH.
              Contact us to create a website for your design business.
            </p>
            <a
              href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20an%20Interior%20Design%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block bg-green-600 px-8 py-4 font-bold text-white"
            >
              Discuss on WhatsApp ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#29251f] px-6 py-7 text-center text-sm text-stone-400">
        © {new Date().getFullYear()} ROOH TECH · Interior Design Concept Demo
      </footer>
    </div>
  )
}

export default InteriorDemo

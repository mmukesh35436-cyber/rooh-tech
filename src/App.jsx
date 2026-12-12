import DemoDetails from "./demos/DemoDetails";
import React, { useState } from "react";
import FinanceDemo from "./demos/FinanceDemo";
import EcommerceDemo from "./demos/EcommerceDemo";
import InteriorDemo from "./demos/InteriorDemo";
import SchoolDemo from "./demos/SchoolDemo";
import CoachingDemo from "./demos/CoachingDemo";

const projects = [
  { name: "Finance Platform", type: "Finance & Consultancy", link: "/demos/finance", icon: "💰" },
  { name: "E-commerce Store", type: "Online Shopping", link: "/demos/ecommerce", icon: "🛍️" },
  { name: "Interior Studio", type: "Interior Design", link: "/demos/interior", icon: "🏡" },
  { name: "School / College", type: "Education Website", link: "/demos/school", icon: "🎓" },
  { name: "Coaching Institute", type: "Coaching & Online Learning", link: "/demos/coaching", icon: "📚" },
];

const services = [
  ["🌐", "Business Websites", "Professional websites for businesses and companies."],
  ["🎓", "Education Websites", "School, college and coaching institute websites."],
  ["🛒", "E-commerce Websites", "Online stores with products and shopping features."],
  ["💳", "Finance Websites", "Loan enquiry and financial service websites."],
  ["🎨", "Portfolio Websites", "Personal portfolios and professional profiles."],
  ["📱", "Responsive Design", "Websites that work on mobile, tablet and desktop."],
];

export default function App() {
  const path = window.location.pathname;
if (path === "/demos/finance")
  return <><FinanceDemo /><DemoDetails type="finance" /></>;

if (path === "/demos/ecommerce")
  return <><EcommerceDemo /><DemoDetails type="ecommerce" /></>;

if (path === "/demos/interior")
  return <><InteriorDemo /><DemoDetails type="interior" /></>;

if (path === "/demos/school")
  return <><SchoolDemo /><DemoDetails type="school" /></>;

if (path === "/demos/coaching")
  return <><CoachingDemo /><DemoDetails type="coaching" /></>;
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Business Website", message: "" });

  const submitForm = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("New Website Enquiry - ROOH TECH");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`
    );
    window.location.href = `mailto:etechnworld2615@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-2xl font-black tracking-wide">
            ROOH<span className="text-cyan-400"> TECH</span>
          </a>
          <button className="text-2xl md:hidden" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 border-b border-white/10 bg-slate-950 p-6 md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0`}>
            {["Home", "Services", "Projects", "About", "Contact"].map((item) => (
              <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-cyan-400">{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden px-5 py-24 md:py-36">
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-5 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">Digital Solutions for Growing Businesses</p>
              <h1 className="text-5xl font-black leading-tight md:text-7xl">Build Your Digital <span className="text-cyan-400">Presence.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">We create professional, responsive and modern websites for businesses, schools, colleges, coaching institutes and entrepreneurs.</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-xl bg-cyan-400 px-7 py-3 font-bold text-slate-950 hover:bg-cyan-300">Get a Website</a>
                <a href="#services" className="rounded-xl border border-white/20 px-7 py-3 font-bold hover:border-cyan-400 hover:text-cyan-400">Our Services</a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl">
              <div className="rounded-2xl bg-slate-900 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-bold">ROOH TECH</span><span className="text-xs text-cyan-400">WEBSITE PREVIEW</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {projects.map((p) => (
                    <a href={p.link} key={p.name} className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400">
                      <div className="text-3xl">{p.icon}</div>
                      <div className="mt-3 font-bold">{p.name}</div>
                      <div className="mt-1 text-xs text-slate-400">{p.type}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-900 px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="font-bold uppercase tracking-widest text-cyan-400">What We Do</p>
              <h2 className="mt-3 text-4xl font-black">Our Services</h2>
              <p className="mt-4 text-slate-400">Everything you need to grow online.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(([icon, title, desc]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-cyan-400/60">
                  <div className="text-4xl">{icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="font-bold uppercase tracking-widest text-cyan-400">Our Work</p>
              <h2 className="mt-3 text-4xl font-black">Live Website Demos</h2>
              <p className="mt-4 text-slate-400">Explore our website concepts and features.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div key={project.name} className="rounded-2xl border border-white/10 bg-slate-900 p-7">
                  <div className="flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 text-5xl">{project.icon}</div>
                  <p className="mt-6 text-sm font-semibold text-cyan-400">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-bold">{project.name}</h3>
                  <a href={project.link} className="mt-6 inline-flex rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300">View Live Demo →</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-slate-900 px-5 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-bold uppercase tracking-widest text-cyan-400">Who We Are</p>
            <h2 className="mt-3 text-4xl font-black">About ROOH TECH</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">ROOH TECH helps businesses and institutions establish a strong online presence through modern website design and digital solutions. Our goal is to make professional websites accessible and useful for everyone.</p>
          </div>
        </section>

        <section id="contact" className="px-5 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-widest text-cyan-400">Let's Talk</p>
              <h2 className="mt-3 text-4xl font-black">Start Your Website Project</h2>
              <p className="mt-5 leading-8 text-slate-300">Tell us what kind of website you need. We will discuss your requirements and help you plan the next step.</p>
              <div className="mt-8 space-y-4 text-slate-300">
                <p>📱 WhatsApp: +91 9151596308</p>
                <p>✉️ Email: etechnworld2615@gmail.com</p>
              </div>
            </div>
            <form onSubmit={submitForm} className="space-y-4 rounded-2xl border border-white/10 bg-slate-900 p-7">
              <input required placeholder="Your Name" className="w-full rounded-lg border border-white/10 bg-slate-950 p-4 outline-none focus:border-cyan-400" value={form.name} onChange={e => setForm({...form, name:e.target.value})}/>
              <input required type="email" placeholder="Email Address" className="w-full rounded-lg border border-white/10 bg-slate-950 p-4 outline-none focus:border-cyan-400" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/>
              <input required placeholder="Phone Number" className="w-full rounded-lg border border-white/10 bg-slate-950 p-4 outline-none focus:border-cyan-400" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})}/>
              <select className="w-full rounded-lg border border-white/10 bg-slate-950 p-4 outline-none focus:border-cyan-400" value={form.service} onChange={e => setForm({...form, service:e.target.value})}>
                {["Business Website","School / College Website","Coaching Website","E-commerce Website","Finance Website","Other"].map(x=><option key={x}>{x}</option>)}
              </select>
              <textarea required rows="4" placeholder="Tell us about your project" className="w-full rounded-lg border border-white/10 bg-slate-950 p-4 outline-none focus:border-cyan-400" value={form.message} onChange={e => setForm({...form, message:e.target.value})}/>
              <button className="w-full rounded-lg bg-cyan-400 p-4 font-black text-slate-950 hover:bg-cyan-300">Send Enquiry by Email</button>
              <p className="text-xs text-slate-500">This opens your email app with the enquiry details filled in.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-900 px-5 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} ROOH TECH. All Rights Reserved.
        <p className="mt-2">Your Business, Our Digital Solutions.</p>
      </footer>

      <a href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20to%20discuss%20a%20website%20project." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl shadow-xl hover:scale-110">✆</a>
    </div>
  );
}

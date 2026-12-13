import React, { useState } from "react";
import FinanceDemo from "./demos/FinanceDemo";
import EcommerceDemo from "./demos/EcommerceDemo";
import InteriorDemo from "./demos/InteriorDemo";
import SchoolDemo from "./demos/SchoolDemo";
import CoachingDemo from "./demos/CoachingDemo";
import DemoDetails from "./demos/DemoDetails";

const WHATSAPP = "919151596308";
const EMAIL = "etechnworld2615@gmail.com";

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

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Business Website",
    message: "",
  });

  const enquiryMessage = () =>
    `New Website Enquiry - ROOH TECH

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message}`;

  const submitEnquiry = (e, channel) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setNotice("");

    const message = enquiryMessage();

    if (channel === "whatsapp") {
      window.location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
      return;
    }

    const subject = encodeURIComponent("New Website Enquiry - ROOH TECH");
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-xl border border-[#DED7C8] bg-white p-4 text-[#252B29] placeholder:text-[#89918B] outline-none focus:border-[#C6A15B]";

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#252B29]">
      <header className="sticky top-0 z-50 border-b border-[#C6A15B]/30 bg-[#173D35]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-2xl font-black tracking-wide">
            ROOH<span className="text-[#D9B66F]"> TECH</span>
          </a>

          <button
            className="text-2xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <nav className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 bg-[#173D35] p-6 text-white md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0`}>
            {["Home", "Services", "Projects", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-white/90 transition hover:text-[#D9B66F]"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden px-5 py-24 md:py-36">
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#C6A15B]/15 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-5 inline-block rounded-full border border-[#C6A15B]/50 bg-white px-4 py-2 text-sm font-semibold text-[#173D35]">
                ✦ Digital Solutions for Growing Businesses
              </p>

              <h1 className="text-5xl font-black leading-tight text-[#173D35] md:text-7xl">
                Build Your Digital <span className="text-[#B18A43]">Presence.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#66716C]">
                We create professional, responsive and modern websites for businesses,
                schools, colleges, coaching institutes and entrepreneurs.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-xl bg-[#173D35] px-7 py-3 font-bold text-white shadow-lg transition hover:bg-[#102E28]">
                  Get a Website →
                </a>
                <a href="#services" className="rounded-xl border border-[#C6A15B] px-7 py-3 font-bold text-[#173D35] transition hover:bg-[#C6A15B]/15">
                  Our Services
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#C6A15B]/40 bg-white p-5 shadow-xl">
              <div className="rounded-2xl bg-[#173D35] p-6 text-white">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-bold">ROOH TECH</span>
                  <span className="text-xs text-[#D9B66F]">WEBSITE PREVIEW</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {projects.map((p) => (
                    <a href={p.link} key={p.name} className="rounded-xl border border-white/15 bg-white/10 p-5 transition hover:border-[#D9B66F] hover:bg-white/15">
                      <div className="text-3xl">{p.icon}</div>
                      <div className="mt-3 font-bold">{p.name}</div>
                      <div className="mt-1 text-xs text-white/65">{p.type}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="font-bold uppercase tracking-widest text-[#B18A43]">What We Do</p>
              <h2 className="mt-3 text-4xl font-black text-[#173D35]">Our Services</h2>
              <p className="mt-4 text-[#66716C]">Everything you need to grow online.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(([icon, title, desc]) => (
                <div key={title} className="rounded-2xl border border-[#E8E1D4] bg-[#F5F1E8] p-7 transition hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-lg">
                  <div className="text-4xl">{icon}</div>
                  <h3 className="mt-5 text-xl font-bold text-[#173D35]">{title}</h3>
                  <p className="mt-3 leading-7 text-[#66716C]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="font-bold uppercase tracking-widest text-[#B18A43]">Our Work</p>
              <h2 className="mt-3 text-4xl font-black text-[#173D35]">Live Website Demos</h2>
              <p className="mt-4 text-[#66716C]">Explore our website concepts and features.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div key={project.name} className="rounded-2xl border border-[#E8E1D4] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex h-24 items-center justify-center rounded-xl bg-[#173D35] text-5xl">
                    {project.icon}
                  </div>
                  <p className="mt-6 text-sm font-semibold text-[#B18A43]">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-bold text-[#173D35]">{project.name}</h3>
                  <a href={project.link} className="mt-6 inline-flex rounded-lg bg-[#173D35] px-5 py-3 font-bold text-white transition hover:bg-[#102E28]">
                    View Live Demo →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#173D35] px-5 py-20 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#D9B66F]">Who We Are</p>
            <h2 className="mt-3 text-4xl font-black">About ROOH TECH</h2>
            <p className="mt-6 text-lg leading-8 text-white/80">
              ROOH TECH helps businesses and institutions establish a strong online
              presence through modern website design and digital solutions.
              Our goal is to make professional websites accessible and useful for everyone.
            </p>
          </div>
        </section>

        <section id="contact" className="px-5 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-widest text-[#B18A43]">Let's Talk</p>
              <h2 className="mt-3 text-4xl font-black text-[#173D35]">Start Your Website Project</h2>
              <p className="mt-5 leading-8 text-[#66716C]">
                Choose any convenient way to contact ROOH TECH.
                We are ready to discuss your project.
              </p>

              <div className="mt-8 space-y-4">
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="block rounded-xl bg-[#198754] p-4 font-bold text-white transition hover:bg-[#146C43]">
                  💬 Chat on WhatsApp: +91 9151596308
                </a>
                <a href={`tel:+${WHATSAPP}`} className="block rounded-xl border border-[#C6A15B] bg-white p-4 font-bold text-[#173D35] transition hover:bg-[#F5F1E8]">
                  📞 Call: +91 9151596308
                </a>
                <a href={`mailto:${EMAIL}`} className="block rounded-xl border border-[#C6A15B] bg-white p-4 font-bold text-[#173D35] transition hover:bg-[#F5F1E8]">
                  ✉️ Email: {EMAIL}
                </a>
              </div>
            </div>

            <form onSubmit={(e) => submitEnquiry(e, "whatsapp")} className="space-y-4 rounded-2xl border border-[#E8E1D4] bg-white p-7 shadow-lg">
              <h3 className="text-2xl font-bold text-[#173D35]">Send Your Enquiry</h3>

              <input required placeholder="Your Name" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Email Address" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input required type="tel" placeholder="Phone Number" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />

              <select className={inputClass} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                {["Business Website", "School / College Website", "Coaching Website", "E-commerce Website", "Finance Website", "Other"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>

              <textarea required rows="4" placeholder="Tell us about your project" className={inputClass} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />

              {notice && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {notice}
                </p>
              )}

              <button disabled={submitting} type="submit" className="w-full rounded-xl bg-[#198754] p-4 font-black text-white transition hover:bg-[#146C43] disabled:opacity-60">
                {submitting ? "Saving Enquiry..." : "Continue to WhatsApp"}
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={(e) => {
                  const formElement = e.currentTarget.form;
                  if (formElement.reportValidity()) {
                    submitEnquiry(e, "email");
                  }
                }}
                className="w-full rounded-xl bg-[#173D35] p-4 font-bold text-white transition hover:bg-[#102E28] disabled:opacity-60"
              >
                Continue by Email
              </button>

              <p className="text-xs text-[#66716C]">
                WhatsApp or your email app will open with your enquiry details ready.
                Press Send to deliver your message.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#C6A15B]/40 bg-[#102E28] px-5 py-8 text-center text-sm text-white/75">
        © {new Date().getFullYear()} ROOH TECH. All Rights Reserved.
        <p className="mt-2 text-[#D9B66F]">Your Business, Our Digital Solutions.</p>
      </footer>

      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello ROOH TECH, I want to discuss a website project.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#198754] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ✆
      </a>
    </div>
  );
}

export default function App() {
  const path = window.location.pathname;

  if (path === "/demos/finance") return <><FinanceDemo /><DemoDetails type="finance" /></>;
  if (path === "/demos/ecommerce") return <><EcommerceDemo /><DemoDetails type="ecommerce" /></>;
  if (path === "/demos/interior") return <><InteriorDemo /><DemoDetails type="interior" /></>;
  if (path === "/demos/school") return <><SchoolDemo /><DemoDetails type="school" /></>;
  if (path === "/demos/coaching") return <><CoachingDemo /><DemoDetails type="coaching" /></>;

  return <HomePage />;
}

import React, { useState } from "react";

export default function CoachingDemo() {
  const [form, setForm] = useState({ name: "", phone: "", course: "" });
  const [sent, setSent] = useState(false);
  const [menu, setMenu] = useState(false);

  const courses = [
    { name: "JEE Preparation", detail: "Physics, Chemistry and Mathematics for engineering entrance exams.", icon: "⚛️", duration: "12 Months" },
    { name: "NEET Preparation", detail: "Biology, Physics and Chemistry for medical entrance exams.", icon: "🧬", duration: "12 Months" },
    { name: "CUET Preparation", detail: "Subject preparation and practice for university entrance exams.", icon: "🎯", duration: "6 Months" },
    { name: "Foundation Classes", detail: "Concept building and academic support for school students.", icon: "📘", duration: "10 Months" },
    { name: "Board Exam Preparation", detail: "Structured revision and practice for school examinations.", icon: "📝", duration: "6 Months" },
    { name: "Computer Courses", detail: "Digital skills, computer fundamentals and practical learning.", icon: "💻", duration: "3–6 Months" },
  ];

  const features = [
    ["👨‍🏫", "Experienced Faculty", "Learn through structured lessons and expert guidance."],
    ["🎥", "Online & Offline Classes", "Flexible learning options for students."],
    ["📝", "Mock Test Series", "Practice tests to evaluate exam readiness."],
    ["📈", "Performance Analysis", "Review progress and identify improvement areas."],
    ["📚", "Study Materials", "Learning notes, practice sheets and revision resources."],
    ["💬", "Doubt Support", "Get help with questions and difficult topics."],
    ["🎯", "Career Guidance", "Guidance for courses, exams and academic goals."],
    ["🧑‍🎓", "Student Support", "Information about batches, schedules and learning."],
  ];

  const submitForm = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="bg-indigo-950 px-5 py-2 text-center text-sm text-white">
        ROOH TECH ACADEMY | Admissions Open | Enquire for Courses
      </div>

      <header className="sticky top-0 z-40 bg-white shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="rounded-xl bg-indigo-950 p-3 text-2xl text-white">📚</span>
            <span>
              <b className="block text-xl font-black text-indigo-950">ROOH TECH</b>
              <small className="text-xs font-bold tracking-widest text-orange-500">ACADEMY</small>
            </span>
          </a>

          <button className="text-2xl md:hidden" onClick={() => setMenu(!menu)}>☰</button>

          <nav className={`${menu ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-4 bg-white p-5 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}>
            {["Home", "About", "Courses", "Features", "Results", "Enquiry"].map(x => (
              <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenu(false)} className="font-semibold hover:text-orange-500">{x}</a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-800 px-5 py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-300">Welcome to ROOH TECH Academy</p>
            <h1 className="mt-5 text-5xl font-black leading-tight md:text-6xl">
              Prepare Smart.<br /><span className="text-orange-400">Achieve More.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-100">
              A modern coaching institute website concept for competitive exams,
              academic coaching and skill development. Explore courses, learning
              features, test preparation and admission enquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#courses" className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-white">Explore Courses</a>
              <a href="#enquiry" className="rounded-lg border border-white/40 px-6 py-3 font-bold">Free Counselling</a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
            <div className="flex aspect-square max-h-80 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-200 to-yellow-100 text-8xl">🎓</div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div><b className="text-xl text-orange-300">Courses</b><p className="text-xs text-indigo-100">Learning</p></div>
              <div><b className="text-xl text-orange-300">Tests</b><p className="text-xs text-indigo-100">Practice</p></div>
              <div><b className="text-xl text-orange-300">Guidance</b><p className="text-xs text-indigo-100">Support</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="flex aspect-video items-center justify-center rounded-3xl bg-orange-50 text-8xl">📖</div>
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-500">About Our Institute</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Learn with ROOH TECH Academy</h2>
            <p className="mt-5 leading-8 text-slate-600">
              ROOH TECH Academy is a coaching website concept created to showcase
              how an educational institute can present its courses, faculty,
              batch information, study resources and admission enquiries online.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The website can be customized with the institute's actual courses,
              teachers, fee details, schedules, results and contact information.
            </p>
            <a href="#enquiry" className="mt-7 inline-block rounded-lg bg-indigo-900 px-6 py-3 font-bold text-white">Talk to Counsellor</a>
          </div>
        </div>
      </section>

      <section id="courses" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-orange-500">Our Programs</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Courses & Exam Preparation</h2>
            <p className="mt-4 text-slate-500">Explore learning programs designed around student goals.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map(c => (
              <article key={c.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="text-5xl">{c.icon}</div>
                <h3 className="mt-5 text-xl font-black text-indigo-950">{c.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{c.detail}</p>
                <p className="mt-4 text-sm font-bold text-orange-600">Duration: {c.duration}</p>
                <a href="#enquiry" className="mt-6 inline-block rounded-lg bg-indigo-900 px-4 py-3 font-bold text-white">Enquire Now →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-orange-500">Student Experience</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Learning Features</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([icon, title, desc]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-4 font-bold text-indigo-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="bg-indigo-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-orange-300">Student Performance</p>
            <h2 className="mt-3 text-4xl font-black">Results & Achievements</h2>
            <p className="mt-4 text-indigo-200">A dedicated section to showcase verified student results and success stories.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              ["🏆", "Student Achievements", "Display verified student ranks and accomplishments."],
              ["📊", "Exam Performance", "Present test performance and academic progress."],
              ["🌟", "Student Testimonials", "Share genuine feedback and learning experiences."],
            ].map(([icon, title, desc]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                <div className="text-5xl">{icon}</div>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-indigo-200">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-500">Start Learning</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Book Your Free Counselling</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Interested in a course? Share your details and choose a program.
              The counselling team can discuss batch options, schedules, fees
              and the admission process.
            </p>
            <div className="mt-8 space-y-3 text-slate-600">
              <p>📍 Address: Your Institute Address, India</p>
              <p>📞 Phone: +91 98765 43210</p>
              <p>✉️ Email: info@example.com</p>
            </div>
          </div>

          <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-4 rounded-2xl border border-slate-200 p-7 shadow-lg">
            <h3 className="text-2xl font-black text-indigo-950">Course Enquiry Form</h3>
            <input required placeholder="Student Name" className="w-full rounded-lg border p-4" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input required type="tel" placeholder="Mobile Number" className="w-full rounded-lg border p-4" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <select required className="w-full rounded-lg border p-4" value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}>
              <option value="">Choose Your Course</option>
              {courses.map(c => <option key={c.name}>{c.name}</option>)}
            </select>
            <button className="w-full rounded-lg bg-orange-500 p-4 font-black text-white hover:bg-orange-600">Submit Course Enquiry</button>
            {sent && <p className="rounded-lg bg-green-100 p-3 text-sm font-semibold text-green-800">Demo enquiry submitted. Connect a backend to receive and store real enquiries.</p>}
          </form>
        </div>
      </section>

      <footer className="bg-slate-950 px-5 py-10 text-center text-slate-300">
        <div className="text-2xl font-black text-white">ROOH TECH</div>
        <p className="mt-1 font-bold tracking-widest text-orange-400">ACADEMY</p>
        <p className="mt-4 text-sm">A Coaching Institute Website Concept by ROOH TECH.</p>
        <p className="mt-2 text-xs text-slate-500">© {new Date().getFullYear()} ROOH TECH Academy. All rights reserved.</p>
      </footer>

      <a href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20a%20coaching%20website."
        target="_blank" rel="noreferrer" aria-label="WhatsApp ROOH TECH"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-xl">
        ✆
      </a>
    </div>
  );
}

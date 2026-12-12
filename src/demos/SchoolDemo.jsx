
import React, { useState } from "react";

export default function SchoolDemo() {
  const [menu, setMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  const courses = [
    ["📘", "School Education", "Classes 6 to 10"],
    ["🔬", "Science Stream", "Physics, Chemistry and Mathematics / Biology"],
    ["📊", "Commerce Stream", "Accountancy, Business Studies and Economics"],
    ["💻", "Computer Studies", "Digital skills and computer education"],
    ["🎓", "Undergraduate Programs", "College-level academic programs"],
    ["📚", "Professional Learning", "Career-focused learning programs"],
  ];

  const facilities = [
    ["🏫", "Modern Classrooms", "Comfortable and technology-enabled learning spaces."],
    ["🔬", "Science Laboratories", "Practical learning and laboratory facilities."],
    ["📚", "Library", "Books, reference materials and reading facilities."],
    ["💻", "Computer Lab", "Computer education and digital learning."],
    ["⚽", "Sports & Activities", "Physical education and extracurricular activities."],
    ["🚌", "Transport", "Transport information for students and parents."],
  ];

  const notices = [
    ["Admissions Open", "Applications are invited for the new academic session."],
    ["Academic Calendar", "View important academic dates and activities."],
    ["Parent Interaction", "Stay connected with teachers and the institution."],
  ];

  const submitForm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="bg-indigo-950 px-4 py-2 text-center text-sm text-white">
        ROOH TECH COLLEGE MANAGEMENT | Admissions & Enquiries Open
      </div>

      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="rounded-xl bg-indigo-950 p-3 text-2xl text-white">🎓</span>
            <span>
              <b className="block text-lg leading-tight text-indigo-950 md:text-xl">
                ROOH TECH
              </b>
              <small className="text-xs font-semibold tracking-wide text-indigo-600">
                COLLEGE MANAGEMENT
              </small>
            </span>
          </a>

          <button className="text-2xl md:hidden" onClick={() => setMenu(!menu)}>
            ☰
          </button>

          <nav className={`${menu ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-4 bg-white p-5 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}>
            {["Home", "About", "Courses", "Facilities", "Notices", "Admission", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenu(false)}
                className="font-semibold text-slate-700 hover:text-indigo-700"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-blue-700 px-5 py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              WELCOME TO ROOH TECH COLLEGE MANAGEMENT
            </span>
            <h1 className="mt-7 text-5xl font-black leading-tight md:text-6xl">
              Education for a <span className="text-yellow-300">Brighter Future.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
              A modern school and college management website concept. Explore academic programs,
              faculty information, campus facilities, admission enquiries and student resources
              in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#admission" className="rounded-lg bg-yellow-400 px-6 py-3 font-bold text-indigo-950">
                Apply for Admission
              </a>
              <a href="#courses" className="rounded-lg border border-white/50 px-6 py-3 font-bold">
                Explore Courses
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-5">
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-blue-200 to-white text-8xl">
              🏫
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div><b className="text-xl text-yellow-300">Academic</b><p className="text-xs text-indigo-100">Programs</p></div>
              <div><b className="text-xl text-yellow-300">Faculty</b><p className="text-xs text-indigo-100">Directory</p></div>
              <div><b className="text-xl text-yellow-300">Student</b><p className="text-xs text-indigo-100">Resources</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="flex aspect-video items-center justify-center rounded-3xl bg-indigo-50 text-8xl">📖</div>
          <div>
            <p className="font-bold uppercase tracking-widest text-indigo-700">About Our Platform</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">ROOH TECH College Management</h2>
            <p className="mt-5 leading-8 text-slate-600">
              ROOH TECH College Management is an educational website concept designed to help
              schools and colleges present their institution online. It brings together
              academic information, admission enquiries, faculty details, notices and campus
              facilities in a professional digital experience.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The layout can be customized with the institution's actual name, logo, courses,
              address, photographs and policies.
            </p>
            <a href="#admission" className="mt-7 inline-block rounded-lg bg-indigo-800 px-6 py-3 font-bold text-white">
              Enquire About Admission
            </a>
          </div>
        </div>
      </section>

      <section id="courses" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-indigo-700">Academic Programs</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Courses & Departments</h2>
            <p className="mt-4 text-slate-500">Explore academic programs and learning opportunities.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map(([icon, title, detail]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-5 text-xl font-bold text-indigo-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{detail}</p>
                <a href="#admission" className="mt-5 inline-block font-bold text-indigo-700">Course Enquiry →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-indigo-700">Campus Experience</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Facilities & Student Life</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map(([icon, title, desc]) => (
              <article key={title} className="rounded-2xl bg-indigo-50 p-7">
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-4 text-xl font-bold text-indigo-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="notices" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-indigo-700">Latest Updates</p>
            <h2 className="mt-3 text-4xl font-black text-indigo-950">Notice Board & Announcements</h2>
          </div>
          <div className="mt-10 space-y-4">
            {notices.map(([title, desc]) => (
              <div key={title} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div><h3 className="font-bold text-indigo-950">{title}</h3><p className="mt-1 text-sm text-slate-500">{desc}</p></div>
                <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">Announcement</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="admission" className="bg-indigo-950 px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-yellow-300">Start Your Journey</p>
            <h2 className="mt-3 text-4xl font-black">Admission Enquiry</h2>
            <p className="mt-5 leading-8 text-indigo-100">
              Interested in joining an academic program? Submit your details through this
              demonstration enquiry form. The institution can contact you with admission
              information, eligibility and fee details.
            </p>
            <div className="mt-8 space-y-3 text-indigo-100">
              <p>📍 Address: Your Institution Address, India</p>
              <p>📞 Phone: +91 98765 43210</p>
              <p>✉️ Email: admissions@example.com</p>
            </div>
          </div>

          <form onSubmit={submitForm} className="space-y-4 rounded-2xl bg-white p-7 text-slate-800">
            <h3 className="text-2xl font-black text-indigo-950">Student Enquiry Form</h3>
            <input required placeholder="Student Name" className="w-full rounded-lg border p-3" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input required type="tel" placeholder="Parent / Student Phone" className="w-full rounded-lg border p-3" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input required type="email" placeholder="Email Address" className="w-full rounded-lg border p-3" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <select required className="w-full rounded-lg border p-3" value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}>
              <option value="">Select Class / Course</option>
              {["Classes 6–8", "Classes 9–10", "Classes 11–12 Science", "Classes 11–12 Commerce", "Undergraduate Program", "Other"].map(x => <option key={x}>{x}</option>)}
            </select>
            <textarea rows="3" placeholder="Your message (optional)" className="w-full rounded-lg border p-3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            <button className="w-full rounded-lg bg-indigo-800 p-4 font-bold text-white hover:bg-indigo-700">Submit Enquiry</button>
            {submitted && <p className="rounded-lg bg-green-100 p-3 text-sm font-semibold text-green-800">Demo enquiry submitted. Connect a backend to receive and store real enquiries.</p>}
          </form>
        </div>
      </section>

      <footer id="contact" className="bg-slate-950 px-5 py-10 text-center text-slate-300">
        <div className="text-2xl font-black text-white">ROOH TECH</div>
        <p className="mt-1 font-semibold text-indigo-300">COLLEGE MANAGEMENT</p>
        <p className="mt-4 text-sm">A School & College Website Concept by ROOH TECH.</p>
        <p className="mt-2 text-xs text-slate-500">© {new Date().getFullYear()} ROOH TECH. All rights reserved.</p>
      </footer>

      <a href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20a%20college%20management%20website."
        target="_blank" rel="noreferrer" aria-label="WhatsApp ROOH TECH"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-xl">
        ✆
      </a>
    </div>
  );
}

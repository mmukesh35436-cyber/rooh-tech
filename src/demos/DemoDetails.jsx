
import React from "react";

const content = {
  finance: {
    brand: "ROOH FINANCE",
    category: "Finance & Loan Solutions",
    title: "Financial Solutions Made Simple",
    intro: "A professional finance website concept for loan companies and financial service providers. Help customers explore loan products, understand eligibility and submit enquiries online.",
    services: [
      ["💰", "Personal Loan", "Loan information, eligibility details and application enquiry."],
      ["🏢", "Business Loan", "Financing information for small businesses and entrepreneurs."],
      ["🏠", "Home Loan", "Home purchase and property financing information."],
      ["🚗", "Car Loan", "Vehicle finance details and customer enquiry."],
      ["🏘️", "Loan Against Property", "Information about property-backed loan services."],
      ["📊", "EMI Calculator", "Estimate monthly instalments using loan amount, rate and tenure."],
    ],
    features: ["Loan Application Form", "Eligibility Information", "EMI Calculator", "Document Checklist", "KYC Information", "Customer Enquiry Management", "WhatsApp Support", "FAQs and Contact"],
    process: ["Choose a loan product", "Review eligibility and documents", "Submit an enquiry", "Company contacts the applicant", "Application review and further processing"],
  },
  ecommerce: {
    brand: "ROOH TECH SHOP",
    category: "E-commerce & Online Shopping",
    title: "Your Online Store, Open 24/7",
    intro: "A modern online shopping website concept for retailers and brands. Present products, organize categories and let customers add items to their cart and place order enquiries.",
    services: [
      ["👕", "Fashion & Clothing", "Showcase clothing, footwear and fashion collections."],
      ["📱", "Electronics", "Display gadgets, accessories and electronic products."],
      ["🏡", "Home & Living", "Present furniture, home decor and household products."],
      ["💄", "Beauty Products", "Organize skincare, beauty and personal care products."],
      ["🎁", "Special Offers", "Highlight discounts, seasonal deals and featured products."],
      ["📦", "Order Enquiries", "Allow customers to submit orders and contact the store."],
    ],
    features: ["Product Catalogue", "Category Filters", "Product Search", "Product Details", "Shopping Cart", "Remove Items", "Order Summary", "WhatsApp Ordering", "Customer Support"],
    process: ["Browse products", "Choose a product", "Add products to cart", "Review the order", "Contact the store to complete the purchase"],
  },
  interior: {
    brand: "ROOH TECH INTERIORS",
    category: "Interior Design & Architecture",
    title: "Beautiful Spaces, Thoughtfully Designed",
    intro: "A premium interior design website concept for interior designers and architecture studios. Showcase completed projects, design services and consultation opportunities.",
    services: [
      ["🛋️", "Living Room Design", "Modern, contemporary and luxury living spaces."],
      ["🛏️", "Bedroom Interiors", "Comfortable and stylish bedroom design concepts."],
      ["🍽️", "Modular Kitchen", "Functional kitchen layouts, cabinets and storage."],
      ["🏢", "Commercial Interiors", "Office, retail and business space design."],
      ["📐", "Space Planning", "Layout planning and efficient use of available space."],
      ["🖼️", "3D Design Concepts", "Visual design concepts for project presentations."],
    ],
    features: ["Project Portfolio", "Interior Design Gallery", "Service Categories", "Design Consultation", "Project Enquiry Form", "Design Packages", "Customer Testimonials", "Contact and WhatsApp"],
    process: ["Share your design requirements", "Discuss space and budget", "Review design concepts", "Finalize the project plan", "Proceed with execution through the design team"],
  },
  school: {
    brand: "ROOH TECH COLLEGE MANAGEMENT",
    category: "School, College & Education Management",
    title: "Manage Education with a Smarter Digital Experience",
    intro: "ROOH TECH College Management is a school and college website concept. It helps educational institutions present academic programs, faculty, campus facilities, admission information, notices and student resources.",
    services: [
      ["🏫", "Institution Profile", "Present the institution's history, vision, mission and leadership."],
      ["📚", "Classes & Courses", "Display academic programs, subjects, departments and curriculum."],
      ["👨‍🏫", "Faculty Directory", "Show teacher profiles, qualifications and departments."],
      ["📝", "Online Admissions", "Provide admission enquiries, eligibility and application information."],
      ["🔬", "Campus Facilities", "Present library, laboratories, classrooms, transport and sports."],
      ["📢", "Notices & Events", "Publish announcements, academic calendars and campus activities."],
    ],
    features: ["Admission Enquiry", "Fee Structure Information", "Faculty Profiles", "Notice Board", "Results Section", "Student Portal Concept", "Campus Gallery", "Parent Information", "Contact and Location"],
    process: ["Explore the institution", "Select a class or course", "Review admission requirements", "Submit an admission enquiry", "Institution contacts the applicant"],
  },
  coaching: {
    brand: "ROOH TECH ACADEMY",
    category: "Coaching & Exam Preparation",
    title: "Prepare Smart. Achieve More.",
    intro: "ROOH TECH Academy is a coaching institute website concept for competitive exam preparation and academic coaching. Present courses, batches, faculty, test series, results and student support.",
    services: [
      ["⚛️", "JEE Preparation", "Physics, Chemistry and Mathematics preparation."],
      ["🧬", "NEET Preparation", "Biology, Physics and Chemistry learning programs."],
      ["🎯", "CUET Preparation", "Entrance exam guidance and practice."],
      ["📘", "Foundation Classes", "Academic support for school students."],
      ["📝", "Mock Test Series", "Practice tests and exam preparation resources."],
      ["🎥", "Online Learning", "Live classes, recorded lessons and digital resources."],
    ],
    features: ["Course Catalogue", "Batch Timings", "Faculty Profiles", "Fee Information", "Mock Tests", "Study Materials", "Results Showcase", "Student Dashboard Concept", "Admission Enquiry", "WhatsApp Counselling"],
    process: ["Select an exam or course", "Choose a batch", "Request counselling", "Discuss fees and schedule", "Complete admission with the institute"],
  },
};

export default function DemoDetails({ type }) {
  const data = content[type];
  if (!data) return null;

  return (
    <section className="bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-widest text-cyan-400">{data.category}</p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">{data.title}</h2>
          <p className="mt-6 text-base leading-8 text-slate-300">{data.intro}</p>
          <span className="mt-5 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            {data.brand} WEBSITE CONCEPT
          </span>
        </div>

        <div className="mt-16">
          <h3 className="text-center text-2xl font-black md:text-3xl">Services & Solutions</h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map(([icon, title, desc]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/60">
                <div className="text-4xl">{icon}</div>
                <h4 className="mt-4 text-xl font-bold">{title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Website Features</h3>
            <p className="mt-3 text-slate-400">Explore the sections and functionality that can be included.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {data.features.map(feature => (
                <div key={feature} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
                  <span className="mr-2 text-cyan-400">✓</span>{feature}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black">How It Works</h3>
            <p className="mt-3 text-slate-400">A simple customer journey through the website.</p>
            <div className="mt-6 space-y-4">
              {data.process.map((step, index) => (
                <div key={step} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-400 font-black text-slate-950">{index + 1}</span>
                  <p className="pt-1 text-sm leading-6 text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-6 text-center md:p-10">
          <h3 className="text-2xl font-black">Want a Website Like This?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            ROOH TECH can plan and develop a professional website around your business or institution's requirements.
          </p>
          <a href="https://wa.me/919151596308?text=Hello%20ROOH%20TECH%2C%20I%20want%20a%20website."
            target="_blank" rel="noreferrer"
            className="mt-6 inline-block rounded-xl bg-green-500 px-7 py-3 font-bold text-white hover:bg-green-400">
            Discuss Your Website on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

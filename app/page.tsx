import Image from "next/image";

export default function Home() {
  return (
    <main className="font-sans text-gray-900">

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <span className="text-white font-bold text-lg tracking-tight">
            Clarks <span className="text-orange-400">Heating &amp; Plumbing</span>
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#services" className="hover:text-orange-400 transition-colors">Services</a>
            <a href="#about" className="hover:text-orange-400 transition-colors">About</a>
            <a href="#testimonials" className="hover:text-orange-400 transition-colors">Reviews</a>
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="Modern boiler and heating system"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-16">
          <span className="inline-block bg-orange-500/20 border border-orange-400/40 text-orange-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Cambridge &amp; Surrounding Areas
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Cambridge&apos;s Trusted <br />
            <span className="text-orange-400">Heating &amp; Plumbing</span> Experts
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Family-run, fully certified engineers delivering reliable boiler servicing,
            heat pump installations, and complete plumbing solutions — done right, first time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
            >
              Get a Free Quote
            </a>
            <a
              href="#services"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Our Services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-300 text-sm">
            {[
              "Gas Safe Registered",
              "Fully Insured",
              "Family-Run Business",
              "Emergency Call-Outs",
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From emergency boiler repairs to renewable energy upgrades — we cover everything
              your home or business needs to stay warm and comfortable.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group border border-slate-100 rounded-2xl p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-block bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-md"
            >
              Book a Service Today
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80"
                alt="Engineer working on a heating system"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6">
                Cambridge&apos;s Reliable,
                <br />Family-Run Heating Experts
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Clarks Heating and Plumbing Services is a family-run business based in Cambridge,
                dedicated to delivering professional heating and plumbing solutions across
                Cambridgeshire and beyond.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our certified engineers bring years of hands-on experience to every job — whether
                it&apos;s a routine boiler service, an emergency repair, or a full renewable
                heating installation. We treat every home and business as if it were our own.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-xl p-4 shadow-sm border border-slate-100"
                  >
                    <div className="text-2xl font-bold text-orange-500">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              <a
                href="#contact"
                className="inline-block bg-slate-900 hover:bg-slate-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-slate-500 text-sm italic">
              Sample reviews — representative of typical customer feedback
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-orange-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section id="contact" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <div>
              <span className="text-orange-400 font-semibold text-sm uppercase tracking-widest">
                Contact Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-slate-300 leading-relaxed mb-10">
                Whether you need a routine boiler service, an urgent repair, or you&apos;re thinking
                about switching to a heat pump — we&apos;re here to help. Get in touch for a free,
                no-obligation quote.
              </p>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-medium">Email</div>
                    <a
                      href="mailto:lee@clarksheating.com"
                      className="text-slate-400 hover:text-orange-400 transition-colors"
                    >
                      lee@clarksheating.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-medium">Location</div>
                    <div className="text-slate-400">Cambridge, Cambridgeshire, UK</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-medium">Working Hours</div>
                    <div className="text-slate-400">Mon–Fri: 08:00 – 17:00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Request a Free Quote</h3>
              <p className="text-slate-500 text-sm mb-6">
                We&apos;ll get back to you within one business day.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Smith"
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Service Required
                  </label>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-slate-700">
                    <option>Boiler Service / Repair</option>
                    <option>Air Source Heat Pump</option>
                    <option>Underfloor Heating</option>
                    <option>Power Flushing</option>
                    <option>Air Conditioning</option>
                    <option>Bathroom Installation</option>
                    <option>Other / Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us a bit about what you need..."
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="button"
                  className="w-full bg-orange-500 hover:bg-orange-400 text-white font-semibold py-3.5 rounded-xl transition-colors text-base"
                >
                  Send My Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-950 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <span>© 2026 Clarks Heating and Plumbing Services LTD. All rights reserved.</span>
          <span>Cambridge, Cambridgeshire, UK</span>
        </div>
      </footer>
    </main>
  );
}

/* ── DATA ── */

const services = [
  {
    icon: "🔥",
    title: "Boiler Installation & Servicing",
    description:
      "Expert installation, servicing, and repair of combi, system, and conventional boilers. Annual safety checks included.",
  },
  {
    icon: "♻️",
    title: "Air Source Heat Pumps",
    description:
      "Future-proof your heating with ASHP technology. We handle design, installation, and ongoing servicing — with support for government grants.",
  },
  {
    icon: "🌡️",
    title: "Underfloor Heating",
    description:
      "Electric and water-based underfloor heating systems for new builds, extensions, kitchens, and bathrooms. Efficient and low-maintenance.",
  },
  {
    icon: "💧",
    title: "Power Flushing",
    description:
      "Deep-clean your central heating system to remove sludge and rust. Restore efficiency and reduce energy bills in one visit.",
  },
  {
    icon: "❄️",
    title: "Air Conditioning",
    description:
      "Professional AC installation for homes and businesses. All major brands, energy-efficient solutions, and full compliance.",
  },
  {
    icon: "🚿",
    title: "Bathroom Design & Installation",
    description:
      "Complete bathroom service from concept to handover — tiling, plumbing, fixtures, and finishes, all under one roof.",
  },
];

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "500+", label: "Happy Customers" },
  { value: "100%", label: "Gas Safe Certified" },
  { value: "24h", label: "Emergency Response" },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Cambridge, CB1",
    text: "Lee and the team replaced our old combi boiler in a single day. Tidy, professional, and the new boiler is working brilliantly. Would highly recommend to anyone in Cambridge.",
  },
  {
    name: "David T.",
    location: "Ely, Cambridgeshire",
    text: "Had an air source heat pump installed earlier this year. The whole process was explained clearly, the work was done to a very high standard, and we've seen a real reduction in our energy bills.",
  },
  {
    name: "Rachel H.",
    location: "Huntingdon, Cambridgeshire",
    text: "Called about a leaking radiator on a Friday afternoon and they came out the same day. Quick, friendly, and reasonably priced. Exactly what you want from a local heating company.",
  },
];

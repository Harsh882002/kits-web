/* ServicesPage.jsx
   Full file: Services page (Vite + React + Tailwind + Framer Motion)
   - Uses local images from /services/<filename> (s1.png .. s11.png)
   - Includes improved hero, animated cards, modal, and a polished CTA footer component (inline)
   - Requires: framer-motion, tailwindcss configured in your project
*/
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SERVICES = [
  { id: 1, title: 'ROBOTICS LAB SETUP FOR SCHOOL & COLLEGES', slug: 'robotics-lab-setup', image: 's1.png', short: 'Complete robotics lab planning, kits, curriculum support and teacher training for schools & colleges.', details: ['Turnkey lab design & installation', 'Starter-to-advanced kit bundles', 'Teacher upskilling & curriculum alignment', 'Maintenance & spare-parts support'] },
  { id: 2, title: 'ROBOTICS AUTOMATION', slug: 'robotics-automation', image: 's2.png', short: 'Industrial robotics: pick & place, packaging, inspection and custom automation solutions.', details: ['Robot selection & integration', 'Process analysis & ROI modeling', 'On-site commissioning', 'After-sales support'] },
  { id: 3, title: 'ELECTRICAL PANELS & SERVICES', slug: 'electrical-panels', image: 's3.png', short: 'Design, fabrication and servicing of LT/MD electrical panels for factories & buildings.', details: ['Panel design (Schematic & wiring)', 'Site inspection & testing', 'Retrofit & upgrades', 'Protective relays & metering'] },
  { id: 4, title: 'SPECIAL PURPOSE MACHINE (SPM) ELECTRICAL PANEL SERVICES', slug: 'spm-electrical-panel', image: 's4.png', short: 'Custom electrical panels and control solutions for special-purpose machines (SPM).', details: ['Custom panel fabrication', 'PLC integration', 'Safety interlocks & wiring', 'On-site troubleshooting'] },
  { id: 5, title: 'PLC AUTOMATION (ACTUATORS & SENSORS)', slug: 'plc-automation', image: 's5.png', short: 'PLC programming, actuator & sensor integration, HMI and SCADA connectivity.', details: ['Custom PLC programs', 'Actuator & sensor selection', 'HMI screens & SCADA links', 'Loop testing & validation'] },
  { id: 6, title: 'AC DRIVES SALES & SERVICES', slug: 'ac-drives', image: 's6.png', short: 'Supply and service of AC drives (VFDs) for motors — energy savings and soft start/stop.', details: ['Drive selection & sizing', 'Parameter tuning & commissioning', 'Repair & spare parts', 'Energy optimization'] },
  { id: 7, title: 'INDUSTRIAL AUTOMATION EQUIPMENTS', slug: 'industrial-automation', image: 's7.png', short: 'Sensors, relays, HMIs, industrial PCs and turnkey automation equipment supply.', details: ['Turnkey equipment supply', 'Panel-to-field integration', 'Warranty & service packs', 'Training & handover'] },
  { id: 8, title: 'STEAM GENERATOR FOR GYMS & HOSPITALS', slug: 'steam-generator', image: 's8.png', short: 'Compact & safe steam generators designed for wellness centers, gyms and hospitals.', details: ['Safety-certified units', 'Installation & piping', 'Service contracts', 'Spare-parts & filters'] },
  { id: 9, title: 'BIOMEDICAL EQUIPMENTS', slug: 'biomedical-equipment', image: 's9.png', short: 'Supply and maintenance of biomedical equipment with compliance & safety support.', details: ['Certified device suppliers', 'Preventive maintenance', 'Calibration & QC', 'Spares & training'] },
  { id: 10, title: 'EDUCATIONAL LABORATORY EQUIPMENTS SALES & SERVICES', slug: 'educational-lab-equipment', image: 's10.png', short: 'Lab equipment for chemistry, physics, electronics labs — sales, setup and servicing.', details: ['Equipment bundles', 'Lab safety setup', 'Installation & training', 'Extended warranties'] },
  { id: 11, title: 'Electric Vehicle Conversion and Service', slug: 'ev-conversion', image: 's11.png', short: 'Convert vehicles to electric, battery systems, and ongoing EV servicing.', details: ['Battery pack design', 'Motor and controller integration', 'Charging integration', 'Servicing & diagnostics'] },
];

// Motion variants
const containerVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } },
};

function CTAFooter() {
  // Polished CTA footer (inline component)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const reduced = useReducedMotion();

  function handleQuickContact(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${name || email || 'website'}`);
    const body = encodeURIComponent(`Name: ${name || '—'}%0AEmail: ${email || '—'}%0A%0AProject details:%0A${message || '—'}`);
    window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`;
  }

  const appear = reduced ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45 } };

  return (
    <motion.section
      {...appear}
      aria-labelledby="cta-heading"
      className="mt-12 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 md:p-8 shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch gap-6">
        {/* Left: headline + microcopy + action buttons + trust badges */}
        <div className="flex-1 min-w-0">
          <h3 id="cta-heading" className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
            Ready to discuss a project?
          </h3>
          <p className="mt-2 text-gray-600 max-w-xl">
            Tell us what you need — we’ll propose a tailored solution and rough budget quickly. Free initial consultation & practical timelines.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium shadow-sm hover:opacity-95"
              href="mailto:info@example.com?subject=Project%20Inquiry"
            >
              Email us
            </a>

            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50" href="/contact">
              Request quote
            </a>

            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50" href="tel:+911234567890">
              Call us
            </a>

            <a className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-green-200 text-sm text-green-700 hover:bg-green-50" href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>

          <div className="mt-4 flex items-center gap-4">
             

            <div className="inline-flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-5 h-5 text-indigo-500" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.8" />
                <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>5+ years experience</span>
            </div>
          </div>
        </div>

        {/* Right: compact contact form */}
        <form
          onSubmit={handleQuickContact}
          className="w-full md:w-96 bg-gradient-to-b from-white to-gray-50 rounded-xl p-4 md:p-5 border border-gray-100 shadow-sm"
          aria-label="Quick contact form"
        >
          <label className="block text-sm font-medium text-gray-700">Quick project note</label>

          <div className="mt-3 grid grid-cols-1 gap-3">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-200 outline-none"
            />
            <input
              type="email"
              placeholder="Email (required)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-200 outline-none"
            />
            <textarea
              placeholder="Short project description"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-200 outline-none resize-none"
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium shadow-sm hover:opacity-95"
            >
              Send enquiry
            </button>

            <a href="mailto:info@example.com" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50">
              Open mail app
            </a>

            <button
              type="button"
              onClick={() => {
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="ml-auto text-sm text-gray-500 hover:text-gray-700"
            >
              Clear
            </button>
          </div>

          <p className="mt-3 text-xs text-gray-400">We respect your privacy — we’ll only use your details to reply about this enquiry.</p>
        </form>
      </div>
    </motion.section>
  );
}





export default function ServicesPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewGrid, setViewGrid] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setShowModal(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter((s) => s.title.toLowerCase().includes(q) || s.short.toLowerCase().includes(q));
  }, [query]);

  function openDetail(s) {
    setSelected(s);
    setShowModal(true);
  }

  // heading underline animation variants
  const underlineVariants = {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* ====== HERO / HEADER (IMPROVED) ====== */}
        <header className="mb-10">
          <div className="flex items-start gap-6">
            {/* decorative vertical accent */}
            <div className="hidden md:flex flex-col items-center">
              <div className="w-1 h-10 bg-indigo-600 rounded-full" />
              <div className="w-1 h-20 bg-indigo-200 mt-2 rounded" />
            </div>

            <div className="flex-1">
             

              {/* Big, prominent heading */}
              <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
                Our Services
                <span className="block mt-2 text-lg font-medium text-gray-600 max-w-2xl">
                  Engineering solutions for education, industry and healthcare.
                </span>
              </motion.h1>

              {/* animated underline */}
              <div className="mt-4 max-w-md">
                <motion.div initial="hidden" animate="visible" variants={underlineVariants} className="h-0.5 bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-300 rounded" style={{ transformOrigin: 'left' }} />
              </div>

              {/* supporting paragraph */}
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }} className="mt-6 text-gray-600 max-w-3xl">
                We design, supply and service industrial & educational systems — from turnkey robotics labs to factory automation, electrical panels, biomedical equipment and EV conversions. Browse services below or search for specific solutions.
              </motion.p>

              {/* (Search + View toggle removed as requested earlier) */}
            </div>
          </div>
        </header>

        {/* ====== SERVICES GRID / LIST ====== */}
        <section>
          <motion.div initial={shouldReduceMotion ? false : 'hidden'} animate={shouldReduceMotion ? false : 'visible'} variants={containerVariants} className={viewGrid ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col gap-4'}>
            {filtered.map((s) => (
              <motion.article
                key={s.id}
                tabIndex={0}
                role="button"
                onClick={() => openDetail(s)}
                onKeyDown={(e) => (e.key === 'Enter' ? openDetail(s) : null)}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 160 }}
                className="group bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                <div className="relative h-44 sm:h-40 lg:h-48 overflow-hidden">
                  <img src={`/services/${s.image}`} alt={s.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.currentTarget.style.filter = 'grayscale(60%)'; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/28 to-transparent" />
                  <div className="absolute left-4 bottom-4 text-white">
                    <h3 className="text-sm sm:text-base font-semibold drop-shadow leading-tight">{s.title}</h3>
                    <p className="text-xs sm:text-sm opacity-90 max-w-xs hidden sm:block">{s.short}</p>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-sm text-gray-600">{s.short}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button onClick={(e) => { e.stopPropagation(); openDetail(s); }} className="text-indigo-600 font-medium hover:underline">Learn more</button>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{s.details.length} features</span>
                    </div>

                    <div>
                      <a href={`mailto:info@example.com?subject=Service inquiry: ${encodeURIComponent(s.title)}`} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm shadow-sm hover:opacity-95">Contact</a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}

            {filtered.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-500">No services match "{query}". Try another keyword.</div>
            )}
          </motion.div>
        </section>

        {/* ====== MODAL ====== */}
        <AnimatePresence>
          {showModal && selected && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />

              <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ type: 'spring', stiffness: 120 }} className="relative max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="h-64 lg:h-auto">
                    <img src={`/services/${selected.image}`} alt={selected.title} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.filter = 'grayscale(60%)'; }} />
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900">{selected.title}</h2>
                    <p className="mt-3 text-gray-700">{selected.short}</p>

                    <ul className="mt-4 space-y-3">
                      {selected.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 w-8 h-8 text-sm font-semibold">{i + 1}</span>
                          <p className="text-gray-700">{d}</p>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex gap-3">
                      <a href={`mailto:info@example.com?subject=Service inquiry: ${encodeURIComponent(selected.title)}`} className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow">Contact Us</a>
                      <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-gray-200">Close</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ====== CTA FOOTER (component inline) ====== */}
        <CTAFooter />
      </div>
    </div>
  );
}

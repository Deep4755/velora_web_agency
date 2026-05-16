import { useState } from "react";
import { Link } from "react-router-dom";
import { stats, testimonials } from "../data/portfolio";
import { StaggerContainer, StaggerItem } from "../components/AnimateIn";
import BrowserMockup from "../components/BrowserMockup";
import usePageTitle from "../hooks/usePageTitle";

const filters = ["All", "Landing Pages", "Business Websites", "Ecommerce"];
const tagMap = { All: null, "Landing Pages": "landing", "Business Websites": "business", Ecommerce: "ecommerce" };

const allProjects = [
  { id: 1, title: "Developer Portfolio", category: "Landing Page", tag: "landing", gradient: "from-gray-900 to-gray-800", liveUrl: "https://codebydeep-co-uk-913554.hostingersite.com/" },
  { id: 2, title: "Local Carpet Fitter", category: "Business Website", tag: "business", gradient: "from-amber-50 to-orange-100", liveUrl: "https://localcarpetfitter.co.uk/" },
  { id: 3, title: "QuickBreak", category: "Landing Page", tag: "landing", gradient: "from-emerald-50 to-teal-100", liveUrl: "https://quick-break-backend.onrender.com/" },
  { id: 4, title: "Fashion Boutique", category: "Ecommerce", tag: "ecommerce", gradient: "from-rose-50 to-pink-100", liveUrl: null },
  { id: 5, title: "SaaS Landing Page", category: "Landing Page", tag: "landing", gradient: "from-blue-50 to-indigo-100", liveUrl: null },
  { id: 6, title: "Fitness Studio", category: "Business Website", tag: "business", gradient: "from-emerald-50 to-teal-100", liveUrl: null },
  { id: 7, title: "Coffee Shop Store", category: "Ecommerce", tag: "ecommerce", gradient: "from-orange-50 to-amber-100", liveUrl: null },
  { id: 8, title: "Yoga Studio", category: "Business Website", tag: "business", gradient: "from-purple-50 to-violet-100", liveUrl: null },
  { id: 9, title: "Tech Startup", category: "Landing Page", tag: "landing", gradient: "from-cyan-50 to-sky-100", liveUrl: null },
  { id: 10, title: "Jewellery Store", category: "Ecommerce", tag: "ecommerce", gradient: "from-pink-50 to-rose-100", liveUrl: null },
  { id: 11, title: "Law Firm", category: "Business Website", tag: "business", gradient: "from-slate-50 to-gray-100", liveUrl: null },
  { id: 12, title: "Pet Shop", category: "Ecommerce", tag: "ecommerce", gradient: "from-lime-50 to-green-100", liveUrl: null },
];

const caseStudies = [
  {
    title: "Local Carpet Fitter — Business Website",
    result: "Professional online presence with improved local SEO and customer enquiries",
    challenge: "A local carpet fitting service needed a professional website to compete with larger companies and attract more local customers.",
    solution: "We built a clean, responsive business website with clear service pages, a contact form, and local SEO optimisation to help them rank in their area.",
    icon: "🏠",
    gradient: "from-amber-50 to-orange-100",
  },
  {
    title: "QuickBreak — Web Application MVP",
    result: "MVP launched helping users find nearby stations with details not available on any map",
    challenge: "An innovative idea to help drivers find nearby service stations with real-time data and route preferences — but no existing solution covered this properly.",
    solution: "Built a full-stack MERN application with API integration for location-based services, real-time data and an intuitive user interface.",
    icon: "📍",
    gradient: "from-emerald-50 to-teal-100",
  },
  {
    title: "Developer Portfolio — Personal Brand",
    result: "Professional portfolio showcasing full-stack development skills and live projects",
    challenge: "Needed a modern, dark-themed portfolio to showcase development work and attract freelance clients.",
    solution: "Designed and built a sleek portfolio with project showcases, live links, tech stack badges and a clean contact section.",
    icon: "💻",
    gradient: "from-gray-100 to-slate-200",
  },
];

export default function PortfolioPage() {
  usePageTitle("Portfolio");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = tagMap[activeFilter] === null
    ? allProjects
    : allProjects.filter(p => p.tag === tagMap[activeFilter]);

  return (
    <>
      {/* Hero */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="section-label mb-4">Our Work</p>
          <h1 className="heading-xl mb-4">Our Portfolio</h1>
          <div className="accent-line mx-auto mb-5" />
          <p className="body-lg !text-white/60 max-w-lg mx-auto">
            Real projects delivered for real businesses. Every site is custom-built and designed to perform.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10" style={{ background: "linear-gradient(90deg, #0a1245, #1B2563, #2d3a8c)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <div key={i} className="py-2">
                <p className="font-black text-4xl mb-1 text-gradient-gold" style={{ fontFamily: "'Inter', sans-serif" }}>{s.value}</p>
                <p className="text-white/50 text-sm uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section className="bg-white section-pad">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="heading-lg mb-3">All Projects</h2>
            <div className="accent-line mx-auto" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="text-sm font-semibold px-5 py-2.5 rounded-xl border-2 transition-all"
                style={
                  activeFilter === f
                    ? { backgroundColor: "#1B2563", color: "white", borderColor: "#1B2563", fontFamily: "'Inter', sans-serif" }
                    : { backgroundColor: "white", color: "#111111", borderColor: "#e5e7eb", fontFamily: "'Inter', sans-serif" }
                }
                onMouseEnter={e => { if (activeFilter !== f) { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.color = "#4F46E5"; } }}
                onMouseLeave={e => { if (activeFilter !== f) { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#1B2563"; } }}
              >
                {f}
              </button>
            ))}
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <StaggerItem key={project.id}>
                <div className="rounded-2xl overflow-hidden border border-gray-100 card-hover bg-white shadow-sm">
                  <BrowserMockup url={project.liveUrl} title={project.title} gradient={project.gradient} />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[#C9A84C] text-xs font-bold uppercase tracking-wider">{project.category}</p>
                      {project.liveUrl && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full uppercase tracking-wide">● Live</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-base text-[#111111] mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-white px-4 py-2 rounded-lg transition-all hover:shadow-md inline-block"
                          style={{ background: "linear-gradient(135deg, #4F46E5, #6366f1)", fontFamily: "'Inter', sans-serif" }}
                        >
                          View Live ↗
                        </a>
                      ) : (
                        <Link
                          to="/contact"
                          className="text-sm font-semibold border-2 border-[#1B2D63] text-[#1B2D63] hover:bg-[#1B2D63] hover:text-white px-4 py-2 rounded-lg transition-colors inline-block"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Get Quote →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-pad" style={{ background: "linear-gradient(180deg, #fafafa, #f0edff)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label">Deep Dives</p>
            <h2 className="heading-lg mb-3">Case Studies</h2>
            <div className="accent-line mx-auto" />
          </div>
          <div className="space-y-6">
            {caseStudies.map((cs, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row">
                  <div className={`lg:w-44 bg-gradient-to-br ${cs.gradient} flex items-center justify-center p-8 text-6xl shrink-0`}>
                    {cs.icon}
                  </div>
                  <div className="p-7 flex-1">
                    <h3 className="font-semibold text-lg text-[#111111] mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{cs.title}</h3>
                    <span
                      className="inline-block text-[#111111] text-xs font-bold px-4 py-1.5 rounded-full mb-5"
                      style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)" }}
                    >
                      📈 {cs.result}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>The Challenge</p>
                        <p className="body-md">{cs.challenge}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>Our Solution</p>
                        <p className="body-md">{cs.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white section-pad">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label">Reviews</p>
            <h2 className="heading-lg mb-3">Client Testimonials</h2>
            <div className="accent-line mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="rounded-2xl p-7 border border-gray-100 card-hover shadow-sm"
                style={{ background: "linear-gradient(135deg, #fafafa, #f0edff)" }}>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-[#C9A84C] text-lg">★</span>)}
                </div>
                <p className="body-lg mb-6">"{t.quote}"</p>
                <div className="border-t border-gray-100 pt-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ background: "linear-gradient(135deg, #4F46E5, #6366f1)" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-base text-[#111111]" style={{ fontFamily: "'Inter', sans-serif" }}>{t.name}</p>
                    <p className="text-sm text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ background: "linear-gradient(135deg, #1B2563 0%, #4F46E5 60%, #C9A84C 100%)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="heading-lg !text-white mb-4">Want to Be Our Next Success Story?</h2>
          <p className="body-lg !text-white/70 mb-8">Let's build something great together. Get a free quote today.</p>
          <Link to="/contact" className="btn-primary">Start Your Project →</Link>
        </div>
      </section>
    </>
  );
}

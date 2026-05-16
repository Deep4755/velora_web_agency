import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[90px]">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            {/* VeloraWeb logo mark */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md shrink-0 overflow-hidden"
              style={{ background: "linear-gradient(135deg, #4F46E5 0%, #1B2D63 100%)" }}
            >
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <path d="M5 8L13 19L21 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 8L13 14L17 8" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-bold text-[#111111] tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", letterSpacing: "-0.01em" }}
              >
                Velora<span style={{ color: "#4F46E5" }}>Web</span>
              </span>
              <span
                className="text-[10px] font-semibold tracking-widest uppercase"
                style={{ fontFamily: "'Inter', sans-serif", color: "#C9A84C" }}
              >
                London
              </span>
            </div>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${
                    isActive
                      ? "text-[#4F46E5] font-semibold"
                      : "text-gray-600 hover:text-[#111111]"
                  }`
                }
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="ml-5 btn-primary !text-base !py-3 !px-7"
            >
              Get Quote
            </Link>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            className="lg:hidden p-2.5 rounded-xl text-gray-500 hover:text-[#111111] hover:bg-gray-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-1 shadow-xl">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? "text-[#4F46E5] font-semibold bg-indigo-50"
                    : "text-gray-600 hover:text-[#111111] hover:bg-gray-50"
                }`
              }
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 btn-primary text-center !text-base !py-3"
          >
            Get Quote
          </Link>
        </div>
      )}
    </nav>
  );
}

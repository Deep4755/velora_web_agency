import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <>
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="section-label mb-4">404</p>
          <h1 className="heading-xl mb-4">Page Not Found</h1>
          <div className="accent-line mx-auto mb-5" />
          <p className="body-lg !text-white/60 max-w-lg mx-auto">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center text-5xl"
            style={{ background: "linear-gradient(135deg, #f0edff, #fafafa)" }}>
            🔍
          </div>
          <h2 className="heading-md mb-4">Let's get you back on track</h2>
          <p className="body-lg mb-8 max-w-md mx-auto">
            The URL you visited doesn't match any page on our site. Here are some helpful links:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">Go Home</Link>
            <Link to="/services" className="btn-outline-navy">Our Services</Link>
            <Link to="/contact" className="btn-outline-navy">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

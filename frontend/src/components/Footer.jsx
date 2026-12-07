import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const popularCities = [
    { name: 'Islamabad', query: 'Islamabad' },
    { name: 'Rawalpindi', query: 'Rawalpindi' },
    { name: 'Lahore', query: 'Lahore' },
    { name: 'Karachi', query: 'Karachi' },
    { name: 'Faisalabad', query: 'Faisalabad' },
  ];

  const quickLinks = [
    { label: 'Homes for Sale', to: '/listings?purpose=Buy&category=Homes' },
    { label: 'Plots & Land', to: '/listings?category=Plots' },
    { label: 'Commercial', to: '/listings?category=Commercial' },
    { label: 'Rentals', to: '/listings?purpose=Rent' },
    { label: 'Verified Agents', to: '/agents' },
  ];

  const companyLinks = [
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Privacy Policy', to: '/privacy' },
  ];

  return (
    <footer className="bg-[#081c17] text-gray-300 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & About Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/falcon-logo.jpeg"
                alt="Falcon Consultants"
                className="h-11 w-11 rounded-xl object-contain bg-white p-1.5 shadow-sm"
              />
              <div>
                <span className="block text-lg font-bold text-white tracking-tight group-hover:text-[#e5a93c] transition">
                  Falcon Consultants
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-emerald-300/80 font-medium">
                  Pakistan Real Estate Portal
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed">
              Trusted property consultancy for buying, selling, and renting homes, plots, and
              commercial spaces across Pakistan with transparent market insights.
            </p>

            <div className="pt-1">
              <Link
                to="/register?role=dealer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#e5a93c] hover:bg-[#d4982c] text-[#081c17] px-4 py-2.5 rounded-xl transition"
              >
                List Your Property <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Popular Cities */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Popular Cities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularCities.map((city) => (
                <li key={city.name}>
                  <Link
                    to={`/listings?city=${encodeURIComponent(city.query)}`}
                    className="text-gray-400 hover:text-[#e5a93c] transition"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Explore Properties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-gray-400 hover:text-[#e5a93c] transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company & Support
            </h3>
            <ul className="space-y-2 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-[#e5a93c] transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-2 text-xs text-gray-400 border-t border-white/10">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="text-[#e5a93c] shrink-0 mt-0.5" />
                <span>Ground Floor, Raahim Emporium, Block G, Fazaia Housing Scheme Tarnol, Islamabad, Pakistan</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-[#e5a93c] shrink-0" />
                <span>+92 (51) 000-0000</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="text-[#e5a93c] shrink-0" />
                <span>falconconsultantspk@gmail.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Falcon Consultants. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/terms" className="hover:text-white transition">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-white transition">
              Help Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
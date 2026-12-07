import { Link } from 'react-router-dom';
import { ShieldCheck, Building2, Users } from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#0f5c4c] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">About Falcon Consultants</h1>
          <p className="mt-3 text-emerald-100 text-sm sm:text-base max-w-2xl">
            Connecting property buyers, sellers, and verified real estate agencies across Pakistan with transparency and speed.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 flex-1">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Who We Are</h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Falcon Consultants is a modern real estate marketplace built for Pakistan’s property market. Whether you are searching for a family home in Islamabad, a commercial plaza in Lahore, or residential plots in Karachi, we bridge the gap between genuine buyers and verified property dealers.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center mb-4">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Verified Agencies</h3>
            <p className="text-sm text-gray-600 mt-2">
              Every dealer and agency goes through phone and profile verification so buyers can inquire with confidence.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center mb-4">
              <Building2 size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Nationwide Coverage</h3>
            <p className="text-sm text-gray-600 mt-2">
              Explore residential, rental, and commercial listings across Islamabad, Rawalpindi, Lahore, Karachi, and major cities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center mb-4">
              <Users size={22} />
            </div>
            <h3 className="font-bold text-gray-900">Direct Communication</h3>
            <p className="text-sm text-gray-600 mt-2">
              Send property inquiries directly to dealers and track every response inside your personal dashboard.
            </p>
          </div>
        </div>

        <div className="bg-[#122620] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">Ready to list or find your next property?</h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Browse active properties or create a free dealer account today.</p>
          </div>
          <Link to="/listings" className="bg-[#e5a93c] hover:bg-[#d6992c] text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-xl shrink-0">
            Explore Listings
          </Link>
        </div>
      </main>
    </div>
  );
}
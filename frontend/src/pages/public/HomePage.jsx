import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Home, Map, Building, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import SearchFilterBar from '../../components/SearchFilterBar';
import PropertyCard from '../../components/PropertyCard';

const CITIES = ['Islamabad', 'Lahore', 'Karachi', 'Rawalpindi', 'Faisalabad', 'Peshawar', 'Multan'];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/properties')
      .then((res) => setFeatured(res.data.slice(0, 6)))
      .catch(() => setFeatured([]));
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0f5c4c] text-white py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
              Find your next property in Pakistan
            </h1>
            <p className="mt-3 text-emerald-100 text-sm sm:text-base">
              Search verified homes, residential plots, and commercial spaces from trusted dealers across Pakistan.
            </p>
          </div>
          <SearchFilterBar />
        </div>
      </section>

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-5">Browse by Property Type</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Homes & Villas', cat: 'Homes', desc: 'Houses, upper portions & apartments', icon: Home },
            { label: 'Residential & Commercial Plots', cat: 'Plots', desc: '5 Marla, 10 Marla & 1 Kanal files/plots', icon: Map },
            { label: 'Commercial Spaces', cat: 'Commercial', desc: 'Offices, shops, plazas & warehouses', icon: Building },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.cat}
                to={`/listings?category=${item.cat}`}
                className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-[#0f5c4c] flex items-center gap-4 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center shrink-0">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{item.label}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Properties</h2>
          <Link to="/listings" className="text-sm font-semibold text-[#0f5c4c] flex items-center gap-1 hover:underline">
            View all listings <ArrowRight size={16} />
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
            No properties listed yet. Register as a dealer to post the first listing!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}
      </section>

      {/* Explore by City */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-5">Explore by city</h2>
        <div className="flex flex-wrap gap-3">
          {CITIES.map((city) => (
            <Link
              key={city}
              to={`/listings?city=${city}`}
              className="bg-white border border-gray-200 hover:border-[#0f5c4c] hover:text-[#0f5c4c] px-6 py-3 rounded-xl text-sm font-semibold text-gray-800 shadow-xs transition"
            >
              {city}
            </Link>
          ))}
        </div>
      </section>

      {/* Dealer CTA Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
        <div className="bg-gradient-to-br from-[#0f5c4c] to-[#0a3f34] text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center shadow-sm">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/10 text-[#e5a93c] px-3 py-1 rounded-full mb-3">
              For Real Estate Agencies
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Are you a dealer or agency?</h2>
            <p className="text-emerald-100/90 text-sm sm:text-base mt-2 max-w-lg">
              Create a dealer account, add your agency profile and start posting listings that buyers can contact you about.
            </p>
            <Link
              to="/register?role=dealer"
              className="inline-block mt-6 bg-[#e5a93c] hover:bg-[#d6992c] text-gray-900 font-bold text-sm px-6 py-3 rounded-xl transition"
            >
              Register as a dealer
            </Link>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-6 space-y-4 border border-white/10">
            {[
              'Sign up and verify your phone number',
              'Build your agency profile',
              'Post listings and receive buyer inquiries',
            ].map((step, i) => (
              <div key={step} className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-[#e5a93c] text-gray-900 text-sm font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm sm:text-base text-white font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
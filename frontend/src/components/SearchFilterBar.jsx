import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchFilterBar({ initialValues = {} }) {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState(initialValues.purpose || 'Buy');
  const [city, setCity] = useState(initialValues.city || '');
  const [category, setCategory] = useState(initialValues.category || '');
  const [maxPrice, setMaxPrice] = useState(initialValues.maxPrice || '');
  const [beds, setBeds] = useState(initialValues.beds || '');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose) params.set('purpose', purpose);
    if (city) params.set('city', city);
    if (category) params.set('category', category);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (beds) params.set('beds', beds);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 text-gray-800">
      {/* Purpose Tabs */}
      <div className="flex gap-2 mb-4">
        {['Buy', 'Rent'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setPurpose(tab)}
            className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition ${
              purpose === tab
                ? 'bg-[#0f5c4c] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filter Inputs */}
      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase text-gray-400 mb-1">City</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
          >
            <option value="">All Pakistan</option>
            <option value="Islamabad">Islamabad</option>
            <option value="Rawalpindi">Rawalpindi</option>
            <option value="Lahore">Lahore</option>
            <option value="Karachi">Karachi</option>
            <option value="Faisalabad">Faisalabad</option>
            <option value="Peshawar">Peshawar</option>
            <option value="Multan">Multan</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase text-gray-400 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
          >
            <option value="">All Categories</option>
            <option value="Homes">Homes</option>
            <option value="Plots">Plots</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase text-gray-400 mb-1">Max Budget</label>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
          >
            <option value="">Any Price</option>
            <option value="5000000">Up to 50 Lakh</option>
            <option value="15000000">Up to 1.5 Crore</option>
            <option value="30000000">Up to 3 Crore</option>
            <option value="60000000">Up to 6 Crore</option>
            <option value="150000000">Up to 15 Crore</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase text-gray-400 mb-1">Bedrooms</label>
          <select
            value={beds}
            onChange={(e) => setBeds(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
          >
            <option value="">Any</option>
            <option value="2">2+ Beds</option>
            <option value="3">3+ Beds</option>
            <option value="4">4+ Beds</option>
            <option value="5">5+ Beds</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-[#e5a93c] hover:bg-[#d6992c] text-gray-900 font-bold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition"
          >
            <Search size={17} /> Search
          </button>
        </div>
      </form>
    </div>
  );
}
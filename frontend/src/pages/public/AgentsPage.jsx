import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BadgeCheck, Phone, MapPin, Building2 } from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function AgentsPage() {
  const [agents, setAgents] = useState([]);
  const [city, setCity] = useState('');

  useEffect(() => {
    const url = city ? `http://localhost:5000/api/agents?city=${city}` : 'http://localhost:5000/api/agents';
    axios.get(url).then((res) => setAgents(res.data));
  }, [city]);

  return (
    <div className="min-h-screen bg-[#f5f8f6]">
      <Navbar />
      <section className="bg-[#0f5c4c] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Verified Real Estate Agencies</h1>
            <p className="text-emerald-100 text-sm mt-1">Connect with registered property consultants across Pakistan.</p>
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-white text-gray-900 rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <option value="">All Cities</option>
            <option value="Islamabad">Islamabad</option>
            <option value="Rawalpindi">Rawalpindi</option>
            <option value="Lahore">Lahore</option>
            <option value="Karachi">Karachi</option>
          </select>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {agents.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border border-gray-200 text-center text-sm text-gray-500">
            No registered agencies found in this city yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <div key={agent.id} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-1.5">
                      {agent.agency_name || agent.name}
                      <BadgeCheck size={18} className="text-[#0f5c4c]" />
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Lead Consultant: {agent.name}</p>
                  </div>
                  <span className="bg-emerald-50 text-[#0f5c4c] text-xs font-bold px-2.5 py-1 rounded-lg">
                    {agent.total_listings} Listings
                  </span>
                </div>

                <div className="text-xs text-gray-600 space-y-1.5">
                  <p className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> {agent.city}</p>
                  <p className="flex items-center gap-2"><Phone size={14} className="text-gray-400" /> {agent.phone}</p>
                </div>

                <div className="pt-2 flex gap-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex-1 text-center bg-[#0f5c4c] text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-[#0b463a]"
                  >
                    Call Agency
                  </a>
                  <Link
                    to={`/listings?city=${agent.city}`}
                    className="flex-1 text-center border border-gray-200 text-gray-700 text-xs font-semibold py-2.5 rounded-xl hover:bg-gray-50"
                  >
                    View Properties
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import SearchFilterBar from '../../components/SearchFilterBar';
import PropertyCard from '../../components/PropertyCard';
import { useAuth } from '../../context/AuthContext';

export default function ListingsPage() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, authAxios } = useAuth();

  const queryString = searchParams.toString();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5000/api/properties?${queryString}`)
      .then((res) => setProperties(res.data))
      .finally(() => setLoading(false));
  }, [queryString]);

  useEffect(() => {
    if (user) {
      authAxios.get('/buyer/saved').then((res) => setSavedIds(res.data.map((p) => p.id))).catch(() => {});
    }
  }, [user]);

  const toggleSave = async (propertyId) => {
    if (!user) return alert('Please log in to save properties');
    if (savedIds.includes(propertyId)) {
      await authAxios.delete(`/buyer/saved/${propertyId}`);
      setSavedIds(savedIds.filter((id) => id !== propertyId));
    } else {
      await authAxios.post(`/buyer/saved/${propertyId}`);
      setSavedIds([...savedIds, propertyId]);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6]">
      <Navbar />
      <div className="bg-[#0f5c4c] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchFilterBar initialValues={Object.fromEntries(searchParams)} />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900">
            {properties.length} {properties.length === 1 ? 'Property' : 'Properties'} Found
          </h1>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">Loading properties...</p>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500 text-sm">
            No properties match your selected filters. Try resetting city or budget.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                onSave={toggleSave}
                isSaved={savedIds.includes(p.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
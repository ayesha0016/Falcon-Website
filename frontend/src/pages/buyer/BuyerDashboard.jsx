import { useEffect, useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import PropertyCard from '../../components/PropertyCard';
import { useAuth } from '../../context/AuthContext';

export default function BuyerDashboard() {
  const { authAxios } = useAuth();
  const [saved, setSaved] = useState([]);

  const load = () => {
    authAxios.get('/buyer/saved').then((res) => setSaved(res.data));
  };

  useEffect(load, []);

  const removeSaved = async (propertyId) => {
    await authAxios.delete(`/buyer/saved/${propertyId}`);
    load();
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col md:flex-row">
      <DashboardSidebar />
      <main className="flex-1 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Saved Properties</h1>
        {saved.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-gray-200 text-sm text-gray-500">
            You haven’t saved any properties yet. Click the heart icon on any listing to save it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {saved.map((p) => (
              <PropertyCard key={p.id} property={p} onSave={removeSaved} isSaved />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
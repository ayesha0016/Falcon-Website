import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatPrice';

export default function DealerListings() {
  const { authAxios } = useAuth();
  const [listings, setListings] = useState([]);

  const load = () => {
    authAxios.get('/dealer/properties').then((res) => setListings(res.data));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property listing?')) return;
    await authAxios.delete(`/properties/${id}`);
    load();
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col md:flex-row">
      <DashboardSidebar />
      <main className="flex-1 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Property Listings</h1>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Property</th>
                <th className="p-4">City</th>
                <th className="p-4">Purpose</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {listings.map((item) => (
                <tr key={item.id}>
                  <td className="p-4 font-semibold text-gray-900">{item.title}</td>
                  <td className="p-4 text-gray-600">{item.city}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-[#0f5c4c]">
                      {item.purpose}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">{formatPKR(item.price)}</td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 p-1">
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
              {listings.length === 0 && (
                <tr><td colSpan="5" className="p-8 text-center text-gray-500">No properties posted yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
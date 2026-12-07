import { useEffect, useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';

export default function DealerInquiries() {
  const { authAxios } = useAuth();
  const [inquiries, setInquiries] = useState([]);

  const load = () => {
    authAxios.get('/dealer/inquiries').then((res) => setInquiries(res.data));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    await authAxios.patch(`/inquiries/${id}`, { status });
    load();
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col md:flex-row">
      <DashboardSidebar />
      <main className="flex-1 p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Buyer Inquiries</h1>

        {inquiries.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-gray-200 text-sm text-gray-500">
            No inquiries received yet.
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div key={inq.id} className="bg-white p-5 rounded-2xl border border-gray-200 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0f5c4c]">{inq.property_title} ({inq.property_city})</p>
                  <h3 className="font-bold text-gray-900 mt-1">{inq.sender_name} • {inq.sender_phone}</h3>
                  <p className="text-sm text-gray-600 mt-2">{inq.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq.id, e.target.value)}
                    className="border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold bg-white"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
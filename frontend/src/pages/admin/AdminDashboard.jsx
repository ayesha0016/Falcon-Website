import { useEffect, useState } from 'react';
import {
  Users, Building2, MessageSquare, Wallet, CheckCircle2,
  XCircle, Flame, ShieldCheck, RefreshCw
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatPrice';

export default function AdminDashboard() {
  const { authAxios } = useAuth();
  const [tab, setTab] = useState('boosts'); // 'boosts' | 'properties' | 'dealers'
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState({
    stats: { totalUsers: 0, totalProperties: 0, totalInquiries: 0, estimatedRevenuePKR: 0 },
    users: [],
    properties: [],
    boostRequests: [],
  });

  const loadOverview = async () => {
    setLoading(true);
    try {
      const res = await authAxios.get('/admin/overview');
      setOverview(res.data);
    } catch {
      // handle error silently
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleBoostDecision = async (requestId, status) => {
    await authAxios.patch(`/admin/boost-requests/${requestId}`, { status });
    loadOverview();
  };

  const handlePropertyUpdate = async (propertyId, payload) => {
    await authAxios.patch(`/admin/properties/${propertyId}/status`, payload);
    loadOverview();
  };

  const handleDealerPlan = async (userId, plan_tier) => {
    const planConfig = {
      free: { listing_limit: 3, hot_credits: 0, super_hot_credits: 0 },
      pro: { listing_limit: 25, hot_credits: 5, super_hot_credits: 1 },
      titanium: { listing_limit: -1, hot_credits: 15, super_hot_credits: 5 },
    };
    await authAxios.patch(`/admin/users/${userId}/plan`, {
      plan_tier,
      ...planConfig[plan_tier],
      is_verified: true,
    });
    loadOverview();
  };

  const { stats, users, properties, boostRequests } = overview;

  return (
    <div className="min-h-screen bg-[#f5f8f6]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Falcon Admin Control Center</h1>
            <p className="text-sm text-gray-500">
              Manage property approvals, paid listing boosts, dealer packages, and revenue
            </p>
          </div>
          <button
            onClick={loadOverview}
            className="bg-white border border-gray-200 hover:border-[#0f5c4c] text-gray-800 text-xs font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 transition"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh Data
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center">
              <Wallet size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-500">Approved Boosts</p>
              <p className="text-xl font-bold text-[#0f5c4c]">
                PKR {(stats.estimatedRevenuePKR || 0).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Building2 size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-500">Total Listings</p>
              <p className="text-xl font-bold text-gray-900">{stats.totalProperties}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Users size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-500">Registered Users</p>
              <p className="text-xl font-bold text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <MessageSquare size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-500">Buyer Inquiries</p>
              <p className="text-xl font-bold text-gray-900">{stats.totalInquiries}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'boosts', label: `Boost Payments (${boostRequests.length})` },
            { id: 'properties', label: `All Properties (${properties.length})` },
            { id: 'dealers', label: `Users & Packages (${users.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-[#0f5c4c] text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Boost Requests */}
        {tab === 'boosts' && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                <tr>
                  <th className="py-3.5 px-4">Dealer</th>
                  <th className="py-3.5 px-4">Property</th>
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Ref / Method</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {boostRequests.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500 text-xs">
                      No boost payment requests yet.
                    </td>
                  </tr>
                ) : (
                  boostRequests.map((reqItem) => (
                    <tr key={reqItem.id}>
                      <td className="py-3.5 px-4 font-semibold text-gray-900">{reqItem.dealer_name}</td>
                      <td className="py-3.5 px-4 text-gray-700">{reqItem.property_title || `#${reqItem.property_id}`}</td>
                      <td className="py-3.5 px-4 uppercase text-xs font-bold text-[#0f5c4c]">
                        {reqItem.requested_tier.replace('_', ' ')}
                      </td>
                      <td className="py-3.5 px-4 font-bold">PKR {reqItem.amount_pkr?.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-xs text-gray-600">
                        {reqItem.payment_method} • <span className="font-mono">{reqItem.transaction_ref || 'N/A'}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            reqItem.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-700'
                              : reqItem.status === 'rejected'
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {reqItem.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleBoostDecision(reqItem.id, 'approved')}
                          className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
                        >
                          <CheckCircle2 size={14} /> Approve
                        </button>
                        <button
                          onClick={() => handleBoostDecision(reqItem.id, 'rejected')}
                          className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold px-3 py-1.5 rounded-lg"
                        >
                          <XCircle size={14} /> Reject
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: All Properties */}
        {tab === 'properties' && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                <tr>
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Dealer</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Quick Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {properties.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3.5 px-4 font-semibold text-gray-900">
                      {p.title}
                      <span className="block text-xs text-gray-400 font-normal">{p.city} • {p.location}</span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-700">{p.dealer_name}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#0f5c4c]">{formatPKR(p.price)}</td>
                    <td className="py-3.5 px-4">
                      <select
                        value={p.listing_tier || 'standard'}
                        onChange={(e) => handlePropertyUpdate(p.id, { listing_tier: e.target.value })}
                        className="border border-gray-200 rounded-lg px-2.5 py-1 text-xs font-semibold bg-white"
                      >
                        <option value="standard">Standard</option>
                        <option value="hot">Hot</option>
                        <option value="super_hot">Super Hot</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handlePropertyUpdate(p.id, { status: 'approved' })}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handlePropertyUpdate(p.id, { status: 'rejected' })}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100"
                      >
                        Hide
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Users & Dealer Plans */}
        {tab === 'dealers' && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                <tr>
                  <th className="py-3.5 px-4">Name / Agency</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">City</th>
                  <th className="py-3.5 px-4">Plan & Credits</th>
                  <th className="py-3.5 px-4 text-right">Assign Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                        {u.agency_name || u.name}
                        {u.is_verified && <ShieldCheck size={15} className="text-[#0f5c4c]" />}
                      </div>
                      <div className="text-xs text-gray-500">{u.email} • {u.phone}</div>
                    </td>
                    <td className="py-3.5 px-4 uppercase text-xs font-bold text-gray-600">{u.role}</td>
                    <td className="py-3.5 px-4 text-gray-700">{u.city}</td>
                    <td className="py-3.5 px-4 text-xs">
                      <span className="font-bold uppercase text-[#0f5c4c]">{u.plan_tier || 'free'}</span>
                      <span className="block text-gray-500">
                        Limit: {u.listing_limit === -1 ? 'Unlimited' : (u.listing_limit ?? 3)} | Hot: {u.hot_credits || 0} | Super: {u.super_hot_credits || 0}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1.5">
                      {['free', 'pro', 'titanium'].map((tier) => (
                        <button
                          key={tier}
                          onClick={() => handleDealerPlan(u.id, tier)}
                          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg capitalize border ${
                            (u.plan_tier || 'free') === tier
                              ? 'bg-[#0f5c4c] text-white border-[#0f5c4c]'
                              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home, KeyRound, Flame, Eye, MousePointerClick, PhoneCall,
  Phone, MessageCircle, MessageSquare, Mail, Calendar, PlusCircle, BarChart3
} from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';

export default function DealerOverview() {
  const { authAxios, user } = useAuth();
  const [purposeFilter, setPurposeFilter] = useState('All'); // 'All' | 'Buy' | 'Rent'
  const [daysFilter, setDaysFilter] = useState('30');
  const [activeMetric, setActiveMetric] = useState('views'); // 'views' | 'clicks' | 'leads'
  const [data, setData] = useState({
    listingStats: { active: 0, forSale: 0, forRent: 0, superHot: 0, hot: 0 },
    analytics: { views: 0, clicks: 0, leads: 0, calls: 0, whatsapp: 0, sms: 0, emails: 0 },
  });

  useEffect(() => {
    authAxios
      .get(`/dealer/analytics?purpose=${purposeFilter}&days=${daysFilter}`)
      .then((res) => setData(res.data))
      .catch(() => {});
  }, [purposeFilter, daysFilter]);

  const { listingStats, analytics } = data;
  const hasAnyActivity = analytics.views > 0 || analytics.clicks > 0 || analytics.leads > 0;

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col md:flex-row">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
            <p className="text-sm text-gray-500">Manage your agency listings, traffic insights, and buyer leads</p>
          </div>
          <Link
            to="/dealer/add-listing"
            className="bg-[#0f5c4c] hover:bg-[#0b463a] text-white text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
          >
            <PlusCircle size={17} /> Post New Property
          </Link>
        </div>

        {/* 1. Zameen-Style Listings Breakdown Card */}
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Listings</h2>
            <Link
              to="/dealer/listings"
              className="text-sm font-semibold text-[#0f5c4c] hover:underline"
            >
              View all Falcon Listings
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Active Total */}
            <div className="lg:col-span-4 lg:border-r lg:border-gray-100 flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-2xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center">
                <Home size={26} />
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Active</p>
                <p className="text-2xl font-bold text-gray-900">{listingStats.active}</p>
              </div>
            </div>

            {/* Category & Boost Counters */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center shrink-0">
                  <Home size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">For Sale</p>
                  <p className="text-lg font-bold text-gray-900">{listingStats.forSale}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <KeyRound size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">For Rent</p>
                  <p className="text-lg font-bold text-gray-900">{listingStats.forRent}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                  <Flame size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Super Hot</p>
                  <p className="text-lg font-bold text-gray-900">{listingStats.superHot}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                  <Flame size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Hot</p>
                  <p className="text-lg font-bold text-gray-900">{listingStats.hot}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Zameen-Style Analytics Card */}
        <section className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* Top Header & Filters */}
          <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">Analytics</h2>

            <div className="flex flex-wrap items-center gap-3">
              {/* All / For Sale / For Rent Pills */}
              <div className="bg-emerald-50/70 p-1 rounded-xl flex items-center text-xs font-semibold">
                {[
                  { label: 'All', value: 'All' },
                  { label: 'For Sale', value: 'Buy' },
                  { label: 'For Rent', value: 'Rent' },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setPurposeFilter(tab.value)}
                    className={`px-3.5 py-1.5 rounded-lg transition ${
                      purposeFilter === tab.value
                        ? 'bg-[#0f5c4c] text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Date Range Dropdown */}
              <div className="relative flex items-center border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-medium text-gray-700 bg-white">
                <select
                  value={daysFilter}
                  onChange={(e) => setDaysFilter(e.target.value)}
                  className="appearance-none pr-6 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="7">Last 7 Days</option>
                  <option value="30">Last 30 Days</option>
                  <option value="90">Last 90 Days</option>
                  <option value="all">All Time</option>
                </select>
                <Calendar size={15} className="text-[#0f5c4c] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-gray-100">
            {/* Primary Tabs: Views, Clicks, Leads */}
            <div className="lg:col-span-6 grid grid-cols-3 divide-x divide-gray-100 border-b lg:border-b-0 lg:border-r border-gray-100">
              <button
                onClick={() => setActiveMetric('views')}
                className={`p-4 flex items-center gap-3 text-left transition border-t-2 ${
                  activeMetric === 'views'
                    ? 'border-[#0f5c4c] bg-emerald-50/30'
                    : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0f5c4c] flex items-center justify-center shrink-0">
                  <Eye size={19} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Views</p>
                  <p className="text-lg font-bold text-gray-900">{analytics.views}</p>
                </div>
              </button>

              <button
                onClick={() => setActiveMetric('clicks')}
                className={`p-4 flex items-center gap-3 text-left transition border-t-2 ${
                  activeMetric === 'clicks'
                    ? 'border-[#0f5c4c] bg-emerald-50/30'
                    : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                  <MousePointerClick size={19} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Clicks</p>
                  <p className="text-lg font-bold text-gray-900">{analytics.clicks}</p>
                </div>
              </button>

              <button
                onClick={() => setActiveMetric('leads')}
                className={`p-4 flex items-center gap-3 text-left transition border-t-2 ${
                  activeMetric === 'leads'
                    ? 'border-[#0f5c4c] bg-emerald-50/30'
                    : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <PhoneCall size={19} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Leads</p>
                  <p className="text-lg font-bold text-gray-900">{analytics.leads}</p>
                </div>
              </button>
            </div>

            {/* Channel Breakdown: Calls, WhatsApp, SMS, Emails */}
            <div className="lg:col-span-6 grid grid-cols-4 divide-x divide-gray-100 p-4 items-center">
              <div className="px-3">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Phone size={12} /> Calls
                </p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{analytics.calls}</p>
              </div>
              <div className="px-3">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MessageCircle size={12} /> WhatsApp
                </p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{analytics.whatsapp}</p>
              </div>
              <div className="px-3">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MessageSquare size={12} /> SMS
                </p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{analytics.sms}</p>
              </div>
              <div className="px-3">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Mail size={12} /> Emails
                </p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{analytics.emails}</p>
              </div>
            </div>
          </div>

          {/* Insights Area */}
          <div className="p-10 text-center">
            {!hasAnyActivity ? (
              <div className="max-w-md mx-auto space-y-2">
                <div className="relative w-14 h-14 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-[#0f5c4c] flex items-center justify-center">
                  <BarChart3 size={26} />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#0f5c4c] text-white text-[11px] font-bold flex items-center justify-center">
                    0
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 pt-2">View In-Depth Insights</h3>
                <p className="text-xs text-gray-500">
                  See the number of views, clicks and leads that your listing has received.
                </p>
              </div>
            ) : (
              <div className="max-w-lg mx-auto space-y-3 text-left">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-gray-700 capitalize">
                    Selected Metric: {activeMetric}
                  </span>
                  <span className="font-bold text-[#0f5c4c]">
                    {analytics[activeMetric]} total in selected period
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0f5c4c] rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, Math.max(12, analytics[activeMetric] * 10))}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Tip: Featured or Hot listings receive up to 3x more buyer views and WhatsApp leads.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
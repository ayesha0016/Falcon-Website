import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building, PlusCircle, MessageSquare, Heart, Shield, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardSidebar() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const dealerLinks = [
    { to: '/dealer', label: 'Overview', icon: LayoutDashboard },
    { to: '/dealer/listings', label: 'My Listings', icon: Building },
    { to: '/dealer/add-listing', label: 'Post Property', icon: PlusCircle },
    { to: '/dealer/inquiries', label: 'Buyer Inquiries', icon: MessageSquare },
  ];

  const buyerLinks = [
    { to: '/buyer', label: 'Saved Properties', icon: Heart },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Admin Control', icon: Shield },
  ];

  const links =
    user?.role === 'admin' ? adminLinks : user?.role === 'dealer' ? dealerLinks : buyerLinks;

  return (
    <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-4 flex flex-col justify-between shrink-0">
      <div>
        <div className="px-3 py-3 mb-4 bg-[#f5f8f6] rounded-xl">
          <p className="text-xs text-gray-500 uppercase font-semibold">{user?.role} Portal</p>
          <p className="font-bold text-gray-900 truncate mt-0.5">{user?.agency_name || user?.name}</p>
        </div>

        <nav className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-[#0f5c4c] text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <Link
        to="/"
        className="mt-6 flex items-center gap-2 px-3 py-2.5 text-sm text-gray-600 hover:text-[#0f5c4c] border-t border-gray-100 pt-4"
      >
        <Home size={16} /> Back to Website
      </Link>
    </aside>
  );
}
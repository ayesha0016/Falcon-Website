import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const dashboardPath =
    user?.role === 'admin' ? '/admin' : user?.role === 'dealer' ? '/dealer' : '/buyer';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/falcon-logo.jpeg"
            alt="Falcon Consultants"
            className="h-9 w-auto object-contain rounded-md"
          />
          <span className="font-bold text-lg text-gray-900 tracking-tight">Falcon Consultants</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-700">
          <Link to="/listings?purpose=Buy" className="hover:text-[#0f5c4c]">Buy</Link>
          <Link to="/listings?purpose=Rent" className="hover:text-[#0f5c4c]">Rent</Link>
          <Link to="/listings?category=Plots" className="hover:text-[#0f5c4c]">Plots</Link>
          <Link to="/listings?category=Commercial" className="hover:text-[#0f5c4c]">Commercial</Link>
          <Link to="/agents" className="hover:text-[#0f5c4c]">Find Agents</Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to={dashboardPath}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-[#0f5c4c] px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                <User size={16} />
                Dashboard ({user.name.split(' ')[0]})
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-500 hover:text-red-600 px-2 py-2"
                title="Logout"
              >
                <LogOut size={17} />
              </button>
              <Link
                to={user.role === 'buyer' ? '/register?role=dealer' : '/dealer/add-listing'}
                className="bg-[#0f5c4c] hover:bg-[#0b463a] text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
              >
                <PlusCircle size={16} /> Post a listing
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-[#0f5c4c] px-3 py-2">
                Log in
              </Link>
              <Link
                to="/register?role=dealer"
                className="bg-[#0f5c4c] hover:bg-[#0b463a] text-white text-sm font-semibold px-4 py-2 rounded-lg"
              >
                Post a listing
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-700">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 text-sm font-medium">
          <Link to="/listings?purpose=Buy" onClick={() => setOpen(false)} className="block py-1.5">Buy</Link>
          <Link to="/listings?purpose=Rent" onClick={() => setOpen(false)} className="block py-1.5">Rent</Link>
          <Link to="/listings?category=Plots" onClick={() => setOpen(false)} className="block py-1.5">Plots</Link>
          <Link to="/agents" onClick={() => setOpen(false)} className="block py-1.5">Find Agents</Link>
          <hr />
          {user ? (
            <>
              <Link to={dashboardPath} onClick={() => setOpen(false)} className="block py-1.5 text-[#0f5c4c] font-semibold">
                Dashboard ({user.name})
              </Link>
              <button onClick={handleLogout} className="block py-1.5 text-red-600">Logout</button>
            </>
          ) : (
            <div className="flex gap-3 pt-1">
              <Link to="/login" className="flex-1 text-center py-2 border border-gray-300 rounded-lg">Log in</Link>
              <Link to="/register" className="flex-1 text-center py-2 bg-[#0f5c4c] text-white rounded-lg">Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(searchParams.get('role') === 'dealer' ? 'dealer' : 'buyer');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    agency_name: '',
    city: 'Islamabad',
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', { ...form, role });
      login(data.user, data.token);
      navigate(role === 'dealer' ? '/dealer' : '/buyer');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="bg-white w-full max-w-md rounded-2xl border border-gray-200 p-8 shadow-xs">
          <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
          <p className="text-sm text-gray-500 mt-1">Select your account type to get started</p>

          {/* Role Switcher */}
          <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mt-5">
            <button
              type="button"
              onClick={() => setRole('buyer')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${role === 'buyer' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600'}`}
            >
              Property Buyer
            </button>
            <button
              type="button"
              onClick={() => setRole('dealer')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${role === 'dealer' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600'}`}
            >
              Real Estate Dealer
            </button>
          </div>

          {error && <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-xl">{error}</div>}

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            {role === 'dealer' && (
              <>
                <input
                  type="text"
                  placeholder="Real Estate Agency Name (e.g. Al-Harmain Associates)"
                  required
                  value={form.agency_name}
                  onChange={(e) => setForm({ ...form, agency_name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                />
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white"
                >
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                </select>
              </>
            )}
            <input
              type="email"
              placeholder="Email Address"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="tel"
              placeholder="Phone Number (03XX-XXXXXXX)"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="password"
              placeholder="Create Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full bg-[#0f5c4c] hover:bg-[#0b463a] text-white font-semibold py-3 rounded-xl text-sm transition"
            >
              Register as {role === 'dealer' ? 'Dealer' : 'Buyer'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-600">
            Already registered? <Link to="/login" className="text-[#0f5c4c] font-semibold">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  MapPin, BedDouble, Bath, Maximize2, Phone, BadgeCheck,
  CheckCircle2, MessageCircle, MessageSquare, Mail
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import { formatPKR } from '../../utils/formatPrice';
import { useAuth } from '../../context/AuthContext';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({
    sender_name: user?.name || '',
    sender_phone: user?.phone || '',
    sender_email: user?.email || '',
    message: 'Hi, I am interested in this property. Please share further details.',
    contact_method: 'email',
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/properties/${id}`).then((res) => setProperty(res.data));
    axios.post(`http://localhost:5000/api/properties/${id}/track`, { type: 'view' }).catch(() => {});
  }, [id]);

  // Track click + log quick lead for Call / WhatsApp / SMS
  const handleDirectContact = (method) => {
    if (!property) return;

    axios.post(`http://localhost:5000/api/properties/${id}/track`, { type: 'click' }).catch(() => {});

    axios.post('http://localhost:5000/api/inquiries', {
      property_id: property.id,
      dealer_id: property.dealer_id,
      buyer_id: user?.id || null,
      sender_name: user?.name || 'Direct Buyer',
      sender_phone: user?.phone || 'Clicked via Portal',
      sender_email: user?.email || '',
      message: `Buyer initiated a ${method.toUpperCase()} contact on "${property.title}".`,
      contact_method: method,
    }).catch(() => {});
  };

  const sendInquiry = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/inquiries', {
      ...form,
      property_id: property.id,
      dealer_id: property.dealer_id,
      buyer_id: user?.id || null,
    });
    setSent(true);
  };

  if (!property) return <div className="p-10 text-center text-sm">Loading property details...</div>;

  const cleanPhone = (property.dealer_phone || '').replace(/[^0-9]/g, '');
  const whatsappPhone = cleanPhone.startsWith('0') ? `92${cleanPhone.slice(1)}` : cleanPhone;

  return (
    <div className="min-h-screen bg-[#f5f8f6]">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <img
              src={property.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'}
              alt={property.title}
              className="w-full h-72 sm:h-96 object-cover"
            />
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-50 text-[#0f5c4c] text-xs font-bold px-3 py-1 rounded-full">
                    For {property.purpose} • {property.property_type}
                  </span>
                  {property.listing_tier === 'super_hot' && (
                    <span className="bg-rose-50 text-rose-600 text-xs font-bold px-3 py-1 rounded-full">
                      Super Hot
                    </span>
                  )}
                  {property.listing_tier === 'hot' && (
                    <span className="bg-amber-50 text-amber-600 text-xs font-bold px-3 py-1 rounded-full">
                      Hot
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-[#0f5c4c]">{formatPKR(property.price)}</p>
              </div>

              <h1 className="text-2xl font-bold text-gray-900">{property.title}</h1>
              <p className="text-sm text-gray-500 flex items-center gap-1.5">
                <MapPin size={16} className="text-[#0f5c4c]" /> {property.location}, {property.city}
              </p>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 text-sm">
                <div className="flex items-center gap-2">
                  <BedDouble size={18} className="text-[#0f5c4c]" />
                  <span><strong>{property.bedrooms}</strong> Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath size={18} className="text-[#0f5c4c]" />
                  <span><strong>{property.bathrooms}</strong> Bathrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 size={18} className="text-[#0f5c4c]" />
                  <span><strong>{property.area_size}</strong></span>
                </div>
              </div>

              <div>
                <h2 className="font-bold text-gray-900 mb-2">Description</h2>
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                  {property.description || 'Prime location property with modern amenities, wide road access, and complete documentation.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Dealer Contact Box */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <div className="border-b border-gray-100 pb-4">
              <p className="text-xs uppercase font-semibold text-gray-400">Listed By</p>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-1.5 mt-1">
                {property.agency_name || property.dealer_name}
                <BadgeCheck size={18} className="text-[#0f5c4c]" />
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Agent: {property.dealer_name}</p>

              {/* Tracked Call, WhatsApp & SMS Buttons */}
              <div className="mt-3 space-y-2">
                <a
                  href={`tel:${property.dealer_phone}`}
                  onClick={() => handleDirectContact('call')}
                  className="w-full border border-[#0f5c4c] text-[#0f5c4c] font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-emerald-50 transition"
                >
                  <Phone size={16} /> Call {property.dealer_phone}
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Hi, I am interested in "${property.title}" listed on Falcon Consultants.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => handleDirectContact('whatsapp')}
                    className="border border-emerald-600 bg-emerald-50 text-emerald-700 font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-100 transition"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>

                  <a
                    href={`sms:${property.dealer_phone}?body=${encodeURIComponent(`Hi, I am interested in "${property.title}".`)}`}
                    onClick={() => handleDirectContact('sms')}
                    className="border border-gray-200 text-gray-700 font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 hover:bg-gray-50 transition"
                  >
                    <MessageSquare size={15} /> SMS
                  </a>
                </div>
              </div>
            </div>

            {sent ? (
              <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl text-sm flex items-start gap-2">
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span>Inquiry sent! The dealer will contact you shortly.</span>
              </div>
            ) : (
              <form onSubmit={sendInquiry} className="space-y-3">
                <h4 className="font-bold text-sm text-gray-900">Send Direct Inquiry</h4>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.sender_name}
                  onChange={(e) => setForm({ ...form, sender_name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone (e.g. 0300-1234567)"
                  required
                  value={form.sender_phone}
                  onChange={(e) => setForm({ ...form, sender_phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  placeholder="Your Email (optional)"
                  value={form.sender_email}
                  onChange={(e) => setForm({ ...form, sender_email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows="3"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-[#0f5c4c] hover:bg-[#0b463a] text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition"
                >
                  <Mail size={16} /> Send Email / Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
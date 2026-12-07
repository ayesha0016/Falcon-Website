import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ImagePlus, X, Loader2, CheckCircle2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';

const CITIES = ['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Faisalabad', 'Peshawar', 'Multan'];

export default function AddPropertyPage() {
  const { authAxios } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    purpose: 'Buy',
    category: 'Homes',
    property_type: 'House',
    city: 'Islamabad',
    location: '',
    price: '',
    area_size: '10 Marla',
    bedrooms: 4,
    bathrooms: 5,
    image_url: '',
    listing_tier: 'standard',
    description: '',
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await authAxios.post('/upload/property-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setForm((prev) => ({ ...prev, image_url: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || 'Image upload failed. Try a JPG/PNG/WEBP under 5MB.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.image_url) {
      setError('Please upload a property image before publishing.');
      return;
    }

    setSubmitting(true);
    try {
      await authAxios.post('/properties', {
        ...form,
        gallery_urls: [form.image_url],
      });
      navigate('/dealer/listings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post listing.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col md:flex-row">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Post a New Property</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Upload clear photos and enter accurate property details to attract serious buyers.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Property Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">Property Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Brand New 10 Marla Designer House in Sector B-17"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
              />
            </div>

            {/* Purpose, Category, Property Type */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Purpose</label>
                <select
                  value={form.purpose}
                  onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
                >
                  <option value="Buy">For Sale (Buy)</option>
                  <option value="Rent">For Rent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
                >
                  <option value="Homes">Homes</option>
                  <option value="Plots">Plots</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Property Type</label>
                <input
                  type="text"
                  required
                  placeholder="House, Apartment, Plot, Shop..."
                  value={form.property_type}
                  onChange={(e) => setForm({ ...form, property_type: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>
            </div>

            {/* City & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">City</label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                  Sector / Society / Location
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Multi Gardens B-17 / DHA Phase 6"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>
            </div>

            {/* Price, Area Size, Bedrooms, Bathrooms */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Price (PKR)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 35000000"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Area Size</label>
                <input
                  type="text"
                  required
                  placeholder="10 Marla"
                  value={form.area_size}
                  onChange={(e) => setForm({ ...form, area_size: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Bedrooms</label>
                <input
                  type="number"
                  min="0"
                  value={form.bedrooms}
                  onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1.5">Bathrooms</label>
                <input
                  type="number"
                  min="0"
                  value={form.bathrooms}
                  onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>
            </div>

            {/* Listing Tier */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">Listing Priority</label>
              <select
                value={form.listing_tier}
                onChange={(e) => setForm({ ...form, listing_tier: e.target.value })}
                className="w-full sm:w-64 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0f5c4c]"
              >
                <option value="standard">Standard Listing</option>
                <option value="hot">Hot Listing</option>
                <option value="super_hot">Super Hot Listing</option>
              </select>
            </div>

            {/* Upload Property Image */}
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-gray-800">
                Upload Property Photo
              </label>

              {!form.image_url ? (
                <label className="border-2 border-dashed border-gray-300 hover:border-[#0f5c4c] bg-emerald-50/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition">
                  {uploading ? (
                    <>
                      <Loader2 size={28} className="text-[#0f5c4c] animate-spin mb-2" />
                      <span className="text-sm font-semibold text-[#0f5c4c]">Uploading photo...</span>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#0f5c4c] flex items-center justify-center mb-2">
                        <Upload size={22} />
                      </div>
                      <span className="text-sm font-semibold text-gray-800">
                        Click to choose a property photo from your device
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        JPG, PNG or WEBP • Max 5MB
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
                  <img
                    src={form.image_url}
                    alt="Uploaded property preview"
                    className="w-full h-60 object-cover"
                  />
                  <div className="p-3 bg-white border-t border-gray-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-emerald-700 flex items-center gap-1.5 truncate">
                      <CheckCircle2 size={15} className="shrink-0" /> Photo uploaded & ready
                    </span>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, image_url: '' })}
                      className="text-xs font-semibold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 shrink-0"
                    >
                      <X size={14} /> Remove
                    </button>
                  </div>
                </div>
              )}

              {/* Optional Direct URL fallback */}
              <div className="pt-1">
                <label className="text-xs text-gray-500 flex items-center gap-1.5 mb-1">
                  <ImagePlus size={13} /> Or paste an external image URL (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-gray-700 focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">Description</label>
              <textarea
                rows="4"
                placeholder="Write key features: corner plot, near park/mosque, servant quarter, solid construction..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-gray-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || uploading}
              className="w-full sm:w-auto bg-[#0f5c4c] hover:bg-[#0b463a] disabled:opacity-60 text-white font-semibold px-7 py-3 rounded-xl text-sm transition"
            >
              {submitting ? 'Publishing Property...' : 'Publish Property'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
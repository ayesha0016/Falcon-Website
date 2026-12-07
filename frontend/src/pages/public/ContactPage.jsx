import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />

      <section className="bg-[#0f5c4c] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Contact Us</h1>
          <p className="mt-3 text-emerald-100 text-sm sm:text-base">
            Have questions about listings, dealer verification, or partnerships? Reach out to our team.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 w-full">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
            <span className="p-2.5 rounded-xl bg-emerald-50 text-[#0f5c4c]">
              <MapPin size={20} />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Head Office</h3>
              <p className="text-xs text-gray-600 mt-1">Ground Floor, Raahim Emporium, Block G, Fazaia Housing Scheme Tarnol, Islamabad, Pakistan</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
            <span className="p-2.5 rounded-xl bg-emerald-50 text-[#0f5c4c]">
              <Phone size={20} />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Phone Support</h3>
              <p className="text-xs text-gray-600 mt-1">+92 3200814584</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
            <span className="p-2.5 rounded-xl bg-emerald-50 text-[#0f5c4c]">
              <Mail size={20} />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Email</h3>
              <p className="text-xs text-gray-600 mt-1">falconconsultantspk@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Send us a message</h2>

          {submitted ? (
            <div className="p-5 bg-emerald-50 text-emerald-900 rounded-xl text-sm">
              Thank you, <strong>{form.name}</strong>! Your message has been received. Our support team will get back to you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
                />
              </div>

              <input
                type="text"
                placeholder="Subject (e.g. Agency Verification, Listing Help)"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0f5c4c]"
              />

              <textarea
                rows="4"
                placeholder="Write your message here..."
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:border-[#0f5c4c]"
              />

              <button
                type="submit"
                className="bg-[#0f5c4c] hover:bg-[#0b463a] text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
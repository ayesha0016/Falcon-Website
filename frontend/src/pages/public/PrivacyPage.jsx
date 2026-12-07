import Navbar from '../../components/Navbar';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />

      <section className="bg-[#0f5c4c] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="mt-2 text-emerald-100 text-xs sm:text-sm">Last updated: November 2026</p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>
              When you register as a buyer or real estate dealer, we collect your full name, email address, phone number, and—for agencies—your agency name and city of operation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">2. How We Use Your Data</h2>
            <p>
              Your contact information is used to manage your account, display verified dealer profiles on active listings, and route property inquiries between buyers and dealers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">3. Data Security</h2>
            <p>
              Passwords are encrypted using industry-standard hashing, and authenticated sessions are secured via JSON Web Tokens (JWT). We never sell your personal contact details to third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">4. Contact Regarding Privacy</h2>
            <p>
              To request updates or deletion of your account data, contact us anytime at <span className="text-[#0f5c4c] font-medium">support@falconconsultants.com</span>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
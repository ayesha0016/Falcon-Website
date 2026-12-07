import Navbar from '../../components/Navbar';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f5f8f6] flex flex-col">
      <Navbar />

      <section className="bg-[#0f5c4c] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="mt-2 text-emerald-100 text-xs sm:text-sm">Last updated: November 2026</p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or registering on Falcon Consultants, you agree to comply with these Terms of Service. If you do not agree, please discontinue use of the platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">2. Dealer & Agency Responsibilities</h2>
            <p>
              Registered real estate dealers and agencies must provide accurate property details, genuine pricing in PKR, and valid ownership or authorization before publishing any listing. Duplicate, misleading, or fraudulent listings will be removed immediately.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">3. Listing Moderation & Expiry</h2>
            <p>
              All newly submitted listings undergo administrative review before going live. Standard listings remain active for 30 days unless renewed or closed by the dealer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">4. Buyer Due Diligence</h2>
            <p>
              Falcon Consultants acts as an online property discovery and inquiry platform. Buyers are advised to independently verify property documents, society NOCs, and site ownership before completing any financial transaction.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
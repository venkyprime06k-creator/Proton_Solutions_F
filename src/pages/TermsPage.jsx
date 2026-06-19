export default function TermsPage() {
  return (
    <div className="container-custom py-20 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold font-display mb-4">Terms of Service</h1>
      <p className="text-text-muted mb-8">Last Updated: June 7, 2026</p>
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
          <p className="text-text-muted">By accessing or using Proton Solutions, powered by Open Intelligence's services, you agree to be bound by these Terms of Service.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">2. User Obligations</h2>
          <p className="text-text-muted">You are responsible for maintaining the security of your account and for any activities that occur under your account.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">3. Payment Terms</h2>
          <p className="text-text-muted">Fees for paid plans are billed in advance on a monthly or yearly basis. All fees are non-refundable.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">4. Contact</h2>
          <p className="text-text-muted">For any questions regarding these terms, contact legal@protonsolutions.ai.</p>
        </section>
      </div>
    </div>
  );
}

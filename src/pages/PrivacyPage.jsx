export default function PrivacyPage() {
  return (
    <div className="container-custom py-20 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold font-display mb-4">Privacy Policy</h1>
      <p className="text-text-muted mb-8">Last Updated: June 7, 2026</p>
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">1. Information We Collect</h2>
          <p className="text-text-muted">We collect information you provide directly to us, such as when you create an account, update your profile, or use our services. This includes your name, email address, and payment information.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">2. How We Use Your Information</h2>
          <p className="text-text-muted">We use the information we collect to provide, maintain, and improve our services, to process transactions, and to communicate with you.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">3. Data Security</h2>
          <p className="text-text-muted">We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-white mb-3">4. Contact Us</h2>
          <p className="text-text-muted">If you have any questions about this Privacy Policy, please contact us at privacy@protonsolutions.ai.</p>
        </section>
      </div>
    </div>
  );
}

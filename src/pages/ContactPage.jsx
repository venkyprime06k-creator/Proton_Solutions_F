import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const supportOptions = [
    { icon: 'fa-envelope', title: 'Email Support', detail: 'support@protonsolutions.ai', action: 'mailto:support@protonsolutions.ai' },
    { icon: 'fa-comments', title: 'Live Chat', detail: 'Available 24/7', action: '#' },
    { icon: 'fa-book', title: 'Documentation', detail: 'Guides & API reference', action: '#' },
    { icon: 'fa-github', title: 'GitHub', detail: 'Open source & examples', action: '#' },
    { icon: 'fa-discord', title: 'Discord', detail: 'Community support', action: '#' },
    { icon: 'fa-twitter', title: 'Twitter', detail: '@ProtonSolutions', action: '#' },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      <div className="bg-grid"></div>
      <div className="bg-orbs">
        <div className="orb orb-cyan"></div>
        <div className="orb orb-violet"></div>
      </div>

      <div className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Get in <span className="gradient-text">Touch</span></h1>
          <p className="text-text-muted text-lg">Have questions? We're here to help. Reach out to our team anytime.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-panel p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-dark"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-dark"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="input-dark"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Message</label>
                <textarea
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-dark resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
                {isSubmitting ? 'Sending...' : 'Send Message'} <i className="fa-solid fa-paper-plane ml-1"></i>
              </button>
            </form>
          </div>

          {/* Support Options */}
          <div>
            <div className="glass-panel p-8 mb-6">
              <h2 className="text-2xl font-bold text-white mb-6">Connect with us</h2>
              <div className="grid grid-cols-2 gap-4">
                {supportOptions.map((option, idx) => (
                  <a
                    key={idx}
                    href={option.action}
                    className="glass-card p-4 text-center hover:border-cyan transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <i className={`fa-solid ${option.icon} text-cyan text-lg`}></i>
                    </div>
                    <h3 className="font-semibold text-white text-sm">{option.title}</h3>
                    <p className="text-text-muted text-xs mt-1">{option.detail}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-panel p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Office Hours</h2>
              <div className="space-y-2 text-text-muted">
                <p className="flex justify-between"><span>Monday - Friday:</span><span>9:00 AM - 6:00 PM EST</span></p>
                <p className="flex justify-between"><span>Saturday:</span><span>10:00 AM - 4:00 PM EST</span></p>
                <p className="flex justify-between"><span>Sunday:</span><span>Closed</span></p>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-text-muted text-sm">Emergency support available 24/7 for Enterprise customers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

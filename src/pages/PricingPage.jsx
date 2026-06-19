import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function PricingPage() {
  const { user } = useAuthStore();
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      features: [
        '100 API calls/month',
        'Basic AI models',
        'Community support',
        '5 conversations history',
        'Standard response time',
      ],
      buttonText: 'Get Started',
      buttonLink: '/signup',
      popular: false,
    },
    {
      name: 'Pro',
      price: { monthly: 29, yearly: 290 },
      description: 'For serious developers',
      features: [
        '10,000 API calls/month',
        'All AI models (GPT-4, Claude, etc.)',
        'Priority support',
        'Unlimited conversations',
        'Advanced analytics',
        'Custom model fine-tuning',
        'Team collaboration',
      ],
      buttonText: 'Upgrade to Pro',
      buttonLink: user ? '/dashboard/billing' : '/signup',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: { monthly: 199, yearly: 1990 },
      description: 'For large organizations',
      features: [
        '100,000 API calls/month',
        'All Pro features',
        '24/7 dedicated support',
        'Custom SLAs (99.99%)',
        'On-premise deployment',
        'SOC2 compliance',
        'Custom model training',
        'Volume discounts',
      ],
      buttonText: 'Contact Sales',
      buttonLink: '/contact',
      popular: false,
    },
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
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Simple, <span className="gradient-text">Transparent</span> Pricing</h1>
          <p className="text-text-muted text-lg">Choose the plan that fits your needs. All plans include access to our core features.</p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 mt-8 p-1 bg-white/5 rounded-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-cyan text-dark' : 'text-text-muted'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-cyan text-dark' : 'text-text-muted'}`}
            >
              Yearly <span className="text-xs text-green-400 ml-1">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'featured' : ''} p-8 relative`}>
              {plan.popular && (
                <div className="badge badge-cyan absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-white">${plan.price[billingCycle]}</span>
                <span className="text-text-muted">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
              </div>
              <p className="text-text-muted text-sm mt-2">{plan.description}</p>
              <Link to={plan.buttonLink} className={`${plan.name === 'Pro' ? 'btn-primary' : 'btn-secondary'} w-full justify-center mt-6 inline-flex`}>
                {plan.buttonText}
              </Link>
              <div className="mt-6">
                <p className="text-sm font-semibold text-white mb-3">Includes:</p>
                <ul className="space-y-2">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-sm text-text-muted">
                      <i className="fa-solid fa-check-circle text-cyan text-xs"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 p-8 glass-panel rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-2">Need a custom plan?</h3>
          <p className="text-text-muted mb-4">Contact us for volume discounts, custom SLAs, and enterprise features.</p>
          <Link to="/contact" className="btn-outline">Contact Sales <i className="fa-solid fa-envelope ml-1"></i></Link>
        </div>
      </div>
    </div>
  );
}

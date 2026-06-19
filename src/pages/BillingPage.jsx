import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function BillingPage() {
  const { user } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = useState((user?.plan || 'free').toLowerCase());

  const currentPlan = {
    free: { name: 'Free', calls: '100 / month', price: '$0' },
    pro: { name: 'Pro', calls: '10,000 / month', price: '$29/month' },
    enterprise: { name: 'Enterprise', calls: '100,000 / month', price: 'Custom' },
  };

  const handleUpgrade = async (plan) => {
    const loadingToast = toast.loading(`Processing upgrade to ${plan}...`);
    try {
      const response = await api.patch('/users/plan', { plan });
      toast.dismiss(loadingToast);
      toast.success(response.data.message || `Successfully upgraded to ${plan}!`);
      
      const newPlan = response.data.user.plan;
      // Update global auth store user object
      const updatedUser = { ...user, plan: newPlan };
      useAuthStore.setState({ user: updatedUser });
      setSelectedPlan(newPlan.toLowerCase());
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error("Failed to upgrade plan:", error);
      toast.error(error.response?.data?.detail || `Failed to upgrade to ${plan}.`);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <div className="bg-grid"></div>
      
      <div className="container-custom py-20">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">Billing & Subscription</h1>
            <p className="text-text-muted">Manage your subscription, payment methods, and billing history.</p>
          </div>
          <Link to="/dashboard" className="btn-secondary text-sm">
            <i className="fa-solid fa-arrow-left mr-1"></i> Back to Dashboard
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Plan */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold text-white mb-4">Current Plan</h2>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <div>
                  <span className="text-lg font-bold text-white">{currentPlan[selectedPlan]?.name} Plan</span>
                  <p className="text-text-muted text-sm mt-1">{currentPlan[selectedPlan]?.calls} API calls</p>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-white">{currentPlan[selectedPlan]?.price}</span>
                  <p className="text-text-muted text-xs">Current subscription</p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold text-white mb-4">Payment Methods</h2>
              <div className="border border-white/10 rounded-xl p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <i className="fa-brands fa-cc-visa text-3xl text-blue-400"></i>
                  <div>
                    <p className="text-white font-medium">Visa ending in 4242</p>
                    <p className="text-text-muted text-xs">Expires 12/2028</p>
                  </div>
                </div>
                <button className="text-cyan text-sm hover:underline">Edit</button>
              </div>
              <button className="btn-secondary w-full mt-4 justify-center text-sm">
                <i className="fa-solid fa-plus mr-1"></i> Add Payment Method
              </button>
            </div>

            {/* Billing History */}
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold text-white mb-4">Billing History</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="pb-3 text-xs font-semibold text-text-muted">Date</th>
                      <th className="pb-3 text-xs font-semibold text-text-muted">Description</th>
                      <th className="pb-3 text-xs font-semibold text-text-muted">Amount</th>
                      <th className="pb-3 text-xs font-semibold text-text-muted">Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/5">
                      <td className="py-3 text-sm">June 1, 2026</td>
                      <td className="py-3 text-sm">Pro Plan - Monthly</td>
                      <td className="py-3 text-sm">$29.00</td>
                      <td className="py-3"><button className="text-cyan text-sm hover:underline">Download</button></td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-3 text-sm">May 1, 2026</td>
                      <td className="py-3 text-sm">Pro Plan - Monthly</td>
                      <td className="py-3 text-sm">$29.00</td>
                      <td className="py-3"><button className="text-cyan text-sm hover:underline">Download</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Upgrade Options */}
          <div>
            <div className="glass-panel p-8 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">Upgrade Options</h2>
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border transition-all ${selectedPlan === 'pro' ? 'border-cyan bg-cyan/5' : 'border-white/10'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">Pro Plan</h3>
                      <p className="text-text-muted text-xs">10,000 API calls/month</p>
                    </div>
                    <span className="text-lg font-bold text-white">$29</span>
                  </div>
                  <p className="text-text-muted text-xs mb-3">/month, billed monthly</p>
                  <button
                    onClick={() => handleUpgrade('Pro')}
                    disabled={selectedPlan === 'pro'}
                    className="w-full btn-primary text-sm justify-center disabled:opacity-50"
                  >
                    {selectedPlan === 'pro' ? 'Current Plan' : 'Upgrade to Pro'}
                  </button>
                </div>
                <div className={`p-4 rounded-xl border transition-all ${selectedPlan === 'enterprise' ? 'border-cyan bg-cyan/5' : 'border-white/10'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">Enterprise</h3>
                      <p className="text-text-muted text-xs">Custom API limits</p>
                    </div>
                    <span className="text-lg font-bold text-white">Custom</span>
                  </div>
                  <p className="text-text-muted text-xs mb-3">Custom pricing & SLAs</p>
                  <button
                    onClick={() => handleUpgrade('Enterprise')}
                    className="w-full btn-secondary text-sm justify-center"
                  >
                    Contact Sales
                  </button>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-text-muted text-xs text-center">
                  All prices are in USD. You can cancel anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function ProfileSettingsPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSavingKeys, setIsSavingKeys] = useState(false);

  const [openAIKey, setOpenAIKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [hfKey, setHfKey] = useState('');
  const [keysStatus, setKeysStatus] = useState({});

  useEffect(() => {
    fetchKeysStatus();
  }, []);

  const fetchKeysStatus = async () => {
    try {
      const res = await api.get('/settings/keys-status');
      setKeysStatus(res.data);
    } catch (err) {
      console.error('Failed to fetch key status:', err);
    }
  };

  const handleSaveKeys = async (e) => {
    e.preventDefault();
    setIsSavingKeys(true);
    try {
      await api.post('/settings/api-keys', {
        openai: openAIKey,
        anthropic: anthropicKey,
        gemini: geminiKey,
        groq: groqKey,
        huggingface: hfKey,
      });
      toast.success('API credentials saved securely');
      setOpenAIKey('');
      setAnthropicKey('');
      setGeminiKey('');
      setGroqKey('');
      setHfKey('');
      fetchKeysStatus();
    } catch (err) {
      toast.error('Failed to save API credentials');
    } finally {
      setIsSavingKeys(false);
    }
  };

  const handleClearKeys = async () => {
    if (!window.confirm('Are you sure you want to clear all your saved custom API credentials?')) return;
    try {
      await api.delete('/settings/api-keys');
      toast.success('All custom credentials removed');
      fetchKeysStatus();
    } catch (err) {
      toast.error('Failed to clear credentials');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Name cannot be empty');
    setIsSavingProfile(true);
    try {
      await api.patch('/users/profile', { name });
      useAuthStore.setState({ user: { ...user, name } });
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return toast.error('New passwords do not match');
    }
    if (newPassword.length < 8) {
      return toast.error('Password must be at least 8 characters');
    }
    setIsChangingPassword(true);
    try {
      await api.post('/auth/change-password', { currentPassword, newPassword });
      toast.success('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to change password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <div className="bg-grid"></div>
      
      <div className="container-custom py-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">Account Settings</h1>
            <p className="text-text-muted">Manage your account preferences and security.</p>
          </div>
          <Link to="/dashboard" className="btn-secondary text-sm">
            <i className="fa-solid fa-arrow-left mr-1"></i> Back to Dashboard
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-panel p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan to-violet flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl font-bold text-dark">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
                <h3 className="font-bold text-white">{user?.name}</h3>
                <p className="text-text-muted text-sm">{user?.email}</p>
                <span className="badge badge-cyan mt-2">{user?.plan || 'Free'} Plan</span>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <button onClick={logout} className="btn-danger w-full justify-center text-sm">
                  <i className="fa-solid fa-sign-out-alt mr-1"></i> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Profile Information */}
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
              <form onSubmit={handleSaveProfile} className="space-y-5 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-dark"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Email Address</label>
                  <input type="email" value={email} disabled className="input-dark opacity-60 cursor-not-allowed" />
                  <p className="text-text-muted text-xs mt-1">Email cannot be changed. Contact support for assistance.</p>
                </div>
                <button type="submit" disabled={isSavingProfile} className="btn-primary">
                  {isSavingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Change Password */}
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold text-white mb-6">Change Password</h2>
              <form onSubmit={handleChangePassword} className="space-y-5 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="input-dark"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="input-dark"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input-dark"
                    required
                  />
                </div>
                <button type="submit" disabled={isChangingPassword} className="btn-outline">
                  {isChangingPassword ? 'Changing...' : 'Change Password'}
                </button>
              </form>
            </div>

            {/* Custom API Credentials */}
            <div className="glass-panel p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Custom API Credentials</h2>
                  <p className="text-text-muted text-xs mt-1">Configure your own keys to bypass platform limits and access direct providers.</p>
                </div>
                <button type="button" onClick={handleClearKeys} className="text-xs font-semibold text-red-400 hover:text-red-300 transition-colors">
                  Clear All
                </button>
              </div>
              <form onSubmit={handleSaveKeys} className="space-y-5 max-w-xl">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">
                    OpenAI API Key {keysStatus.openai && <span className="text-green-400 text-xs ml-2">✓ Configured</span>}
                  </label>
                  <input
                    type="password"
                    value={openAIKey}
                    onChange={(e) => setOpenAIKey(e.target.value)}
                    placeholder={keysStatus.openai ? "••••••••••••••••" : "sk-..."}
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">
                    Anthropic API Key {keysStatus.anthropic && <span className="text-green-400 text-xs ml-2">✓ Configured</span>}
                  </label>
                  <input
                    type="password"
                    value={anthropicKey}
                    onChange={(e) => setAnthropicKey(e.target.value)}
                    placeholder={keysStatus.anthropic ? "••••••••••••••••" : "sk-ant-..."}
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">
                    Google Gemini Key {keysStatus.gemini && <span className="text-green-400 text-xs ml-2">✓ Configured</span>}
                  </label>
                  <input
                    type="password"
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    placeholder={keysStatus.gemini ? "••••••••••••••••" : "AIzaSy..."}
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">
                    Groq API Key {keysStatus.groq && <span className="text-green-400 text-xs ml-2">✓ Configured</span>}
                  </label>
                  <input
                    type="password"
                    value={groqKey}
                    onChange={(e) => setGroqKey(e.target.value)}
                    placeholder={keysStatus.groq ? "••••••••••••••••" : "gsk_..."}
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">
                    Hugging Face Token {keysStatus.huggingface && <span className="text-green-400 text-xs ml-2">✓ Configured</span>}
                  </label>
                  <input
                    type="password"
                    value={hfKey}
                    onChange={(e) => setHfKey(e.target.value)}
                    placeholder={keysStatus.huggingface ? "••••••••••••••••" : "hf_..."}
                    className="input-dark"
                  />
                </div>
                <button type="submit" disabled={isSavingKeys} className="btn-primary">
                  {isSavingKeys ? 'Saving credentials...' : 'Save Credentials'}
                </button>
              </form>
            </div>

            {/* Info Box */}
            <div className="glass-panel p-8">
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-robot text-cyan text-xl"></i>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">AI Models Available</h3>
                  <p className="text-text-muted text-sm mb-2">
                    All models are pre-configured with our platform system keys. 
                    You can use all model tiers immediately without adding any keys! Custom credentials are completely optional.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="badge badge-cyan">Llama 3.3 70B</span>
                    <span className="badge badge-cyan">Llama 3.2 3B</span>
                    <span className="badge badge-cyan">Gemini 2.5 Flash</span>
                    <span className="badge badge-cyan">Dolphin Mixtral</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

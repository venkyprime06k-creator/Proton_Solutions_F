import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';
import api from '../lib/api';

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingKeys, setIsSavingKeys] = useState(false);

  const [openAIKey, setOpenAIKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [hfKey, setHfKey] = useState('');

  // On mount, fetch masked keys from backend (not the actual keys)
  useEffect(() => {
    const fetchKeysStatus = async () => {
      try {
        const res = await api.get('/settings/keys-status');
        // res.data could have booleans like hasOpenAI, hasAnthropic, etc.
        // For simplicity, we don't show existing keys, just a message.
      } catch (err) {
        console.error('Failed to fetch key status');
      }
    };
    fetchKeysStatus();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Name cannot be empty');
    setIsSavingProfile(true);
    try {
      await api.patch('/users/profile', { name });
      useAuthStore.setState({ user: { ...user, name } });
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setIsSavingProfile(false);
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
      toast.success('API keys saved securely (encrypted)');
      setOpenAIKey(''); setAnthropicKey(''); setGeminiKey(''); setGroqKey(''); setHfKey('');
    } catch (err) {
      toast.error('Failed to save keys');
    } finally {
      setIsSavingKeys(false);
    }
  };

  const handleClearKeys = async () => {
    try {
      await api.delete('/settings/api-keys');
      toast.success('All API keys removed');
    } catch (err) {
      toast.error('Failed to clear keys');
    }
  };

  return (
    <div className="min-h-screen bg-dark text-text-main flex">
      <aside className="w-64 border-r border-white/5 bg-[#06080d] p-6 hidden md:flex flex-col gap-8">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-white"><span className="text-cyan text-2xl">🧠</span><span>Proton Solutions</span></Link>
        <nav className="flex-grow flex flex-col gap-2">
          <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/5 text-text-muted hover:text-white text-sm font-semibold"><i className="fa-solid fa-chart-line w-5"></i>Overview</Link>
          <Link to="/chat" className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-white/5 text-text-muted hover:text-white text-sm font-semibold"><i className="fa-solid fa-comments w-5"></i>Chat Console</Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/5 border border-white/5 text-cyan text-sm font-semibold"><i className="fa-solid fa-gear w-5"></i>Settings</Link>
        </nav>
        <div className="border-t border-white/5 pt-6">
          <button onClick={() => { logout(); navigate('/'); }} className="btn-ghost justify-center py-2 text-xs font-semibold rounded-lg text-red-400 w-full">Sign Out</button>
        </div>
      </aside>

      <main className="flex-grow p-6 md:p-10 overflow-y-auto max-w-4xl mx-auto w-full">
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white mb-8">Account Settings</h1>
        <div className="grid grid-cols-1 gap-8">
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-white mb-4">Profile Information</h3>
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4 max-w-md">
              <div><label className="text-xs font-semibold text-text-muted">Email</label><input type="email" disabled value={email} className="bg-white/5 border border-white/5 rounded-lg px-3 py-2 text-sm text-text-muted w-full" /></div>
              <div><label className="text-xs font-semibold text-text-main">Name</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <button type="submit" disabled={isSavingProfile} className="btn-gradient w-fit py-2 px-6 text-sm">{isSavingProfile ? 'Saving...' : 'Save Profile'}</button>
            </form>
          </div>

          <div className="glass-panel p-6">
            <div className="flex justify-between items-start mb-4">
              <div><h3 className="text-lg font-bold text-white">Custom API Credentials</h3><p className="text-xs text-text-muted">Securely stored encrypted on our servers</p></div>
              <button onClick={handleClearKeys} className="text-xs font-bold text-red-400 hover:underline">Clear All</button>
            </div>
            <form onSubmit={handleSaveKeys} className="flex flex-col gap-4 max-w-xl">
              <div><label className="text-xs font-semibold text-text-main">OpenAI API Key</label><input type="password" value={openAIKey} onChange={(e) => setOpenAIKey(e.target.value)} placeholder="sk-..." className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <div><label className="text-xs font-semibold text-text-main">Anthropic API Key</label><input type="password" value={anthropicKey} onChange={(e) => setAnthropicKey(e.target.value)} placeholder="sk-ant-..." className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <div><label className="text-xs font-semibold text-text-main">Google Gemini Key</label><input type="password" value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} placeholder="AIzaSy..." className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <div><label className="text-xs font-semibold text-text-main">Groq API Key</label><input type="password" value={groqKey} onChange={(e) => setGroqKey(e.target.value)} placeholder="gsk_..." className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <div><label className="text-xs font-semibold text-text-main">Hugging Face Token</label><input type="password" value={hfKey} onChange={(e) => setHfKey(e.target.value)} placeholder="hf_..." className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white w-full" /></div>
              <button type="submit" disabled={isSavingKeys} className="btn-gradient w-fit py-2 px-6 text-sm">{isSavingKeys ? 'Saving...' : 'Save Credentials'}</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

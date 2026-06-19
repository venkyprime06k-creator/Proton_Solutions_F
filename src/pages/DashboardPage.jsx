import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import api from '../lib/api';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [metrics, setMetrics] = useState({
    totalCalls: 0,
    limit: 100,
    successfulCalls: 0,
    failedCalls: 0,
    averageResponseTime: 0,
  });
  const [recentChats, setRecentChats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch metrics
      const metricsRes = await api.get('/analytics/metrics');
      setMetrics(metricsRes.data.metrics);
      
      // Fetch recent conversations
      const chatsRes = await api.get('/chat/conversations?limit=5');
      setRecentChats(chatsRes.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const usagePercent = Math.min(100, Math.round((metrics.totalCalls / metrics.limit) * 100));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-cyan text-2xl">🧠</span>
            <span className="font-bold text-white">Proton Solutions</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link to="/chat" className="btn-primary py-2 px-4 text-sm">
              <i className="fa-solid fa-comment-dots mr-1"></i> New Chat
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan to-violet flex items-center justify-center text-dark font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-white text-sm hidden md:block">{user?.name?.split(' ')[0]}</span>
                <i className="fa-solid fa-chevron-down text-text-muted text-xs"></i>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-[#141826] border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-text-muted hover:bg-white/5 hover:text-white transition-colors">
                  <i className="fa-solid fa-user"></i> Profile Settings
                </Link>
                <Link to="/dashboard/billing" className="flex items-center gap-3 px-4 py-3 text-sm text-text-muted hover:bg-white/5 hover:text-white transition-colors">
                  <i className="fa-solid fa-credit-card"></i> Billing
                </Link>
                <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                  <i className="fa-solid fa-sign-out-alt"></i> Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="pt-16">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-cyan/10 via-violet/10 to-transparent border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-2xl md:text-3xl font-bold font-display text-white">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-text-muted mt-1">Track your AI agent usage and performance.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content - Left Side */}
            <div className="lg:col-span-2 space-y-6">
              {/* Start New Chat Card */}
              <div className="glass-panel p-6">
                <h2 className="text-lg font-bold text-white mb-4">Start a new conversation</h2>
                <Link to="/chat" className="w-full flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4 hover:border-cyan transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                      <i className="fa-solid fa-message text-cyan"></i>
                    </div>
                    <div>
                      <p className="text-white font-medium">New Chat</p>
                      <p className="text-text-muted text-xs">Start a fresh conversation with AI</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-arrow-right text-text-muted group-hover:text-cyan group-hover:translate-x-1 transition-all"></i>
                </Link>
              </div>

              {/* Recent Chats */}
              <div className="glass-panel p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-white">Recent Conversations</h2>
                  <Link to="/chat" className="text-cyan text-sm hover:underline">View all →</Link>
                </div>
                {recentChats.length > 0 ? (
                  <div className="space-y-2">
                    {recentChats.map((chat) => (
                      <Link
                        key={chat.id}
                        to={`/chat/${chat.id}`}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-all group"
                      >
                        <i className="fa-solid fa-comment text-text-muted group-hover:text-cyan"></i>
                        <span className="flex-1 text-text-muted group-hover:text-white truncate">
                          {chat.title || 'Untitled Conversation'}
                        </span>
                        <span className="text-text-muted text-xs">
                          {chat.updated_at || chat.updatedAt 
                            ? new Date(chat.updated_at || chat.updatedAt).toLocaleDateString() 
                            : 'N/A'}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="fa-solid fa-comments text-4xl text-text-muted mb-3"></i>
                    <p className="text-text-muted">No conversations yet</p>
                    <Link to="/chat" className="btn-primary text-sm mt-3 inline-block">Start your first chat</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar - Stats & Profile */}
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="glass-panel p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan to-violet flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl font-bold text-dark">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{user?.name}</h3>
                <p className="text-text-muted text-sm">{user?.email}</p>
                <div className="flex justify-center gap-2 mt-3">
                  <span className="badge badge-cyan">{user?.plan || 'Free'} Plan</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <Link to="/settings" className="btn-secondary text-sm w-full justify-center">
                    <i className="fa-solid fa-gear mr-1"></i> Account Settings
                  </Link>
                </div>
              </div>

              {/* Usage Stats Card */}
              <div className="glass-panel p-6">
                <h3 className="text-lg font-bold text-white mb-4">API Usage</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-text-muted">Monthly Calls</span>
                    <span className="text-white font-semibold">{metrics.totalCalls} / {metrics.limit}</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan to-violet transition-all duration-500 rounded-full" 
                      style={{ width: `${usagePercent}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">{metrics.successfulCalls}</div>
                    <div className="text-xs text-text-muted">Successful</div>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-400">{metrics.averageResponseTime}ms</div>
                    <div className="text-xs text-text-muted">Avg Latency</div>
                  </div>
                </div>
                {metrics.totalCalls >= metrics.limit && (
                  <Link to="/dashboard/billing" className="btn-primary w-full mt-4 text-sm justify-center">
                    Upgrade Plan →
                  </Link>
                )}
              </div>

              {/* Quick Tips */}
              <div className="glass-panel p-6">
                <h3 className="text-lg font-bold text-white mb-3">💡 Quick Tips</h3>
                <ul className="space-y-2 text-sm text-text-muted">
                  <li className="flex items-start gap-2">
                    <i className="fa-solid fa-robot text-cyan text-xs mt-0.5"></i>
                    <span>Try different AI models for various tasks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fa-solid fa-database text-cyan text-xs mt-0.5"></i>
                    <span>Conversations are saved automatically</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fa-solid fa-key text-cyan text-xs mt-0.5"></i>
                    <span>Add API keys in Settings for advanced models</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }
    
    setIsLoading(true);
    try {
      const result = await login(email, password);
      console.log('Login successful, user:', result.user);
      
      toast.success('Signed in successfully!');
      
      // Force navigation after state update
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 100);
      
    } catch (error) {
      console.error('Login error:', error);
      toast.error(error.response?.data?.error || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12 relative z-10">
      <div className="glass-panel max-w-md w-full p-8 flex flex-col gap-6 border border-white/5 bg-[#141826]/40 backdrop-blur-md">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl font-bold text-white mb-2">
            <span className="text-cyan text-3xl font-bold">🧠</span>
            <span>Proton Solutions</span>
          </Link>
          <h2 className="text-xl font-semibold text-white tracking-tight">Sign in to your account</h2>
          <p className="text-xs text-text-muted mt-1">Access advanced models and persistent memory layers</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-text-main">Email Address</label>
            <input 
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-xs font-semibold text-text-main">Password</label>
            </div>
            <input 
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-gradient w-full justify-center py-2.5 text-sm font-semibold rounded-lg mt-2 disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-xs text-text-muted">
          Don't have an account?{' '}
          <Link to="/signup" className="text-cyan hover:underline font-medium">
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
}

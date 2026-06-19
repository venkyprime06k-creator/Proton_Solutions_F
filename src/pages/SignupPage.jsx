import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const { signup } = useAuthStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      return toast.error('Please fill in all fields');
    }
    if (password.length < 8) {
      return toast.error('Password must be at least 8 characters');
    }

    setIsLoading(true);
    try {
      const result = await signup(email, password, name);
      console.log('Signup successful, user:', result.user);
      
      toast.success('Account created successfully! Welcome to Proton Solutions 🎉');
      
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 100);
      
    } catch (error) {
      console.error('Signup error:', error);
      toast.error(error.response?.data?.error || 'Failed to create account. Email may already be in use.');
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
          <h2 className="text-xl font-semibold text-white tracking-tight">Create your account</h2>
          <p className="text-xs text-text-muted mt-1">Deploy autonomous agent loops with persistent memory</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-semibold text-text-main">Full Name</label>
            <input 
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera" 
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan transition-colors"
            />
          </div>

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
            <label htmlFor="password" className="text-xs font-semibold text-text-main">Password</label>
            <input 
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters" 
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-gradient w-full justify-center py-2.5 text-sm font-semibold rounded-lg mt-2 disabled:opacity-50"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="text-center text-xs text-text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan hover:underline font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

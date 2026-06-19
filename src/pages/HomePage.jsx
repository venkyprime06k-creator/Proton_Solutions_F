import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import GroqLogo from '../Logos/Groq_Logo.png';
import NvidiaLogo from '../Logos/nvidia_Logo.png';
import OpenRouterLogo from '../Logos/openrouter_Logo.png';

export default function HomePage() {
  const { user } = useAuthStore();
  const [counters, setCounters] = useState({ users: 0, calls: 0, models: 0, uptime: 0 });
  const statsRef = useRef(null);
  const animatedRef = useRef(false);

  const features = [
    { icon: 'fa-brain', title: 'Autonomous Agents', desc: 'Deploy intelligent agents that can reason, plan, and execute complex tasks autonomously.', color: 'from-cyan-500 to-blue-500' },
    { icon: 'fa-database', title: 'Vector Memory', desc: 'Persistent memory layer that learns from every interaction, improving over time.', color: 'from-purple-500 to-pink-500' },
    { icon: 'fa-sliders-h', title: 'Multi-Model', desc: 'Seamlessly switch between GPT-4, Claude, Gemini, Llama, and 50+ open-source models.', color: 'from-orange-500 to-red-500' },
    { icon: 'fa-shield-alt', title: 'Enterprise Security', desc: 'SOC2 compliant, end-to-end encryption, and role-based access control.', color: 'from-green-500 to-teal-500' },
    { icon: 'fa-chart-line', title: 'Real-time Analytics', desc: 'Monitor usage, latency, and performance with detailed dashboards.', color: 'from-blue-500 to-cyan-500' },
    { icon: 'fa-cloud-upload-alt', title: 'Easy Deployment', desc: 'Deploy on AWS, GCP, Azure, or on-premise with one-click.', color: 'from-indigo-500 to-purple-500' },
  ];

  const brandPartners = [
    { 
      name: 'Groq', 
      logo: GroqLogo,
      alt: 'Groq Logo',
      description: 'Lightning-fast AI inference',
      color: 'from-orange-500 to-red-500',
      textColor: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
      features: ['Ultra-low latency', 'High throughput', 'Cost-effective']
    },
    { 
      name: 'OpenRouter', 
      logo: OpenRouterLogo,
      alt: 'OpenRouter Logo',
      description: 'Access 200+ AI models with one API',
      color: 'from-blue-500 to-cyan-500',
      textColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      features: ['Unified API', '200+ models', 'Pay-as-you-go']
    },
    { 
      name: 'NVIDIA', 
      logo: NvidiaLogo,
      alt: 'NVIDIA Logo',
      description: 'Enterprise-grade AI acceleration',
      color: 'from-green-500 to-emerald-500',
      textColor: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      features: ['GPU acceleration', 'Enterprise security', 'Scale with confidence']
    },
  ];

  const announcements = [
    { icon: 'fa-newspaper', title: 'Latest News', desc: 'Proton Solutions Advanced now available with 200+ models', link: '/announcements', color: 'text-cyan-400' },
    { icon: 'fa-graduation-cap', title: 'Internships Open', desc: 'Apply for Software Engineering, DevOps & Content roles', link: '/announcements', color: 'text-green-400' },
    { icon: 'fa-briefcase', title: 'We\'re Hiring!', desc: 'Join our team - Full Stack, AI/ML, Product roles', link: '/announcements', color: 'text-purple-400' },
  ];

  // Stats counter animation
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !animatedRef.current) {
        animatedRef.current = true;
        
        const targets = { users: 15000, calls: 100, models: 50, uptime: 99.99 };
        const duration = 2000;
        const stepTime = 20;
        const steps = duration / stepTime;
        
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setCounters({
            users: Math.min(targets.users, Math.floor((step / steps) * targets.users)),
            calls: Math.min(targets.calls, Math.floor((step / steps) * targets.calls)),
            models: Math.min(targets.models, Math.floor((step / steps) * targets.models)),
            uptime: Math.min(targets.uptime, parseFloat(((step / steps) * targets.uptime).toFixed(2))),
          });
          
          if (step >= steps) clearInterval(interval);
        }, stepTime);
      }
    }, { threshold: 0.2 });

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="bg-grid"></div>
      <div className="bg-orbs">
        <div className="orb orb-cyan"></div>
        <div className="orb orb-violet"></div>
        <div className="orb orb-pink"></div>
      </div>

      {/* Hero Section */}
      <section className="container-custom pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="text-center max-w-4xl mx-auto animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan/10 border border-cyan/20 rounded-full text-xs font-semibold text-cyan mb-6 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cyan"></span>
            <span>🚀 PUBLIC BETA NOW LIVE</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
            Build the Future of
            <span className="gradient-text block mt-2">Autonomous AI Agents</span>
          </h1>
          
          <p className="text-lg text-text-muted mt-6 max-w-2xl mx-auto">
            Deploy production-ready AI agents with persistent memory, multi-model orchestration, 
            and enterprise-grade security. Powered by Groq & OpenRouter.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            {user ? (
              <Link to="/dashboard" className="btn-primary group">
                Go to Dashboard 
                <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn-primary group">
                  Start Building Free 
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </Link>
                <Link to="/pricing" className="btn-secondary group">
                  View Pricing 
                  <i className="fa-solid fa-tag ml-2 group-hover:rotate-12 transition-transform"></i>
                </Link>
              </>
            )}
          </div>
          
          <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-text-muted">
            <span className="flex items-center gap-2"><i className="fa-solid fa-check-circle text-cyan"></i> No credit card required</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-check-circle text-cyan"></i> 100 free API calls</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-check-circle text-cyan"></i> Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Brand Partners Section */}
      <section className="container-custom py-12">
        <div className="text-center mb-8">
          <span className="badge badge-cyan mb-2">POWERED BY</span>
          <h2 className="text-2xl md:text-3xl font-bold font-display">Trusted by Industry Leaders</h2>
          <p className="text-text-muted text-sm mt-2">We partner with the best AI infrastructure providers</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {brandPartners.map((partner, index) => (
            <div 
              key={index}
              className={`glass-panel p-6 text-center hover:scale-105 transition-all duration-300 cursor-pointer ${partner.bgColor} border ${partner.borderColor}`}
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${partner.color} flex items-center justify-center mx-auto mb-4 shadow-lg overflow-hidden p-2`}>
                <img 
                  src={partner.logo} 
                  alt={partner.alt}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <h3 className={`text-xl font-bold ${partner.textColor} mb-2`}>{partner.name}</h3>
              <p className="text-text-muted text-sm mb-3">{partner.description}</p>
              <div className="flex flex-wrap gap-2 justify-center mt-3">
                {partner.features.map((feature, idx) => (
                  <span key={idx} className="text-[10px] bg-white/5 px-2 py-1 rounded-full">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <span className="text-xs text-text-muted">Official Integration Partner</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements Bar */}
      <section className="container-custom py-8">
        <div className="grid md:grid-cols-3 gap-4">
          {announcements.map((item, index) => (
            <Link 
              key={index} 
              to={item.link}
              className="glass-panel p-4 flex items-center gap-4 hover:border-cyan/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl ${item.color.replace('text', 'bg')}/10 border ${item.color.replace('text', 'border')}/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${item.icon} ${item.color} text-xl`}></i>
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{item.title}</h3>
                <p className="text-text-muted text-xs">{item.desc}</p>
              </div>
              <i className="fa-solid fa-chevron-right text-text-muted ml-auto group-hover:translate-x-1 transition-transform"></i>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge badge-cyan mb-4">FEATURES</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display">Everything You Need to Build AI Agents</h2>
          <p className="text-text-muted mt-4">Powerful tools and infrastructure to create, deploy, and scale intelligent agents.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="feature-card group hover:-translate-y-2 transition-all duration-300">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                <i className={`fa-solid ${feature.icon} text-white text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section with Counter Animation */}
      <section ref={statsRef} className="bg-gradient-to-b from-transparent to-white/5 py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="badge badge-violet mb-4">TRUSTED BY DEVELOPERS</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display">Powering the Next Generation of AI</h2>
            <p className="text-text-muted mt-4">Join thousands of developers building amazing applications with Proton Solutions, powered by Open Intelligence.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="glass-panel p-6">
              <div className="text-4xl md:text-5xl font-bold gradient-text">{counters.users.toLocaleString()}+</div>
              <div className="text-sm text-text-muted mt-2">Active Developers</div>
            </div>
            <div className="glass-panel p-6">
              <div className="text-4xl md:text-5xl font-bold gradient-text">{counters.calls}K+</div>
              <div className="text-sm text-text-muted mt-2">API Calls Daily</div>
            </div>
            <div className="glass-panel p-6">
              <div className="text-4xl md:text-5xl font-bold gradient-text">{counters.models}+</div>
              <div className="text-sm text-text-muted mt-2">Supported Models</div>
            </div>
            <div className="glass-panel p-6">
              <div className="text-4xl md:text-5xl font-bold gradient-text">{counters.uptime}%</div>
              <div className="text-sm text-text-muted mt-2">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Model Tiers Section */}
      <section className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge badge-cyan mb-4">MODEL TIERS</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display">Choose Your Intelligence Level</h2>
          <p className="text-text-muted mt-4">Different tiers for different needs. From fast responses to enterprise-grade AI.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 text-center hover:border-cyan/30 transition-all">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-shield text-green-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Proton Solutions Basic</h3>
            <p className="text-text-muted text-sm mt-2">Fast responses for everyday tasks</p>
            <div className="mt-4">
              <span className="text-xs text-orange-400">Powered by</span>
              <div className="text-cyan text-sm font-semibold mt-1">Groq</div>
            </div>
          </div>
          
          <div className="glass-panel p-6 text-center hover:border-cyan/30 transition-all">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-chart-line text-blue-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Proton Solutions Pro</h3>
            <p className="text-text-muted text-sm mt-2">Balanced speed and intelligence</p>
            <div className="mt-4">
              <span className="text-xs text-orange-400">Powered by</span>
              <div className="text-cyan text-sm font-semibold mt-1">OpenRouter</div>
            </div>
          </div>
          
          <div className="glass-panel p-6 text-center hover:border-cyan/30 transition-all">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-brain text-purple-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Proton Solutions Advanced</h3>
            <p className="text-text-muted text-sm mt-2">Complex reasoning, higher accuracy</p>
            <div className="mt-4 text-orange-400 text-sm">Coming Soon</div>
          </div>
          
          <div className="glass-panel p-6 text-center hover:border-cyan/30 transition-all">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-crown text-cyan-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Proton Solutions Enterprise</h3>
            <p className="text-text-muted text-sm mt-2">Most powerful for enterprise tasks</p>
            <div className="mt-4">
              <span className="text-xs text-orange-400">Powered by</span>
              <div className="text-cyan text-sm font-semibold mt-1">NVIDIA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Partners Section */}
      <section className="container-custom py-12">
        <div className="glass-panel p-8 text-center bg-gradient-to-br from-cyan/5 via-violet/5 to-transparent">
          <h3 className="text-xl font-bold text-white mb-2">Seamless Integration with Leading Providers</h3>
          <p className="text-text-muted text-sm mb-6">Proton Solutions integrates directly with Groq, OpenRouter, and NVIDIA to deliver the best AI experience</p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
                <img src={GroqLogo} alt="Groq" className="w-full h-full object-contain rounded-full" />
              </div>
              <span className="text-xs text-text-muted">Groq</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
                <img src={OpenRouterLogo} alt="OpenRouter" className="w-full h-full object-contain rounded-full" />
              </div>
              <span className="text-xs text-text-muted">OpenRouter</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
                <img src={NvidiaLogo} alt="NVIDIA" className="w-full h-full object-contain rounded-full" />
              </div>
              <span className="text-xs text-text-muted">NVIDIA</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom py-20">
        <div className="glass-panel p-12 text-center rounded-2xl bg-gradient-to-br from-cyan/5 via-violet/5 to-transparent">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Ready to Build Intelligent Agents?</h2>
          <p className="text-text-muted max-w-2xl mx-auto mb-8">
            Join thousands of developers building the next generation of AI applications. 
            Get started today with 100 free API calls.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link to="/dashboard" className="btn-primary group">
                Go to Dashboard 
                <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn-primary group">
                  Get Started Free 
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </Link>
                <Link to="/contact" className="btn-secondary group">
                  Contact Sales 
                  <i className="fa-solid fa-envelope ml-2 group-hover:scale-110 transition-transform"></i>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="text-center pb-8 text-text-muted text-xs">
        <p>© {new Date().getFullYear()} Proton Solutions, powered by Open Intelligence. All rights reserved. Powered by Groq, OpenRouter & NVIDIA.</p>
      </div>
    </div>
  );
}

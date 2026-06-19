import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

export default function AnnouncementsPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('news');
  const [isLoading, setIsLoading] = useState(false);
  
  // Sample data - In production, fetch from your backend API
  const [news, setNews] = useState([
    {
      id: 1,
      title: '🚀 Proton Solutions Launches New AI Model',
      summary: 'We are excited to announce the release of Proton Solutions Advanced, our most powerful AI model yet.',
      date: '2026-06-10',
      category: 'Product',
      readTime: '3 min read',
      content: 'Proton Solutions Advanced brings state-of-the-art reasoning capabilities...'
    },
    {
      id: 2,
      title: '💡 Partnership with NVIDIA',
      summary: 'Proton Solutions partners with NVIDIA to bring Nemotron models to our platform.',
      date: '2026-06-05',
      category: 'Partnership',
      readTime: '2 min read',
      content: 'This partnership enables enterprise-grade AI capabilities...'
    },
    {
      id: 3,
      title: '🎉 10,000 Active Users!',
      summary: 'We\'ve reached a major milestone of 10,000 active developers on Proton Solutions.',
      date: '2026-06-01',
      category: 'Milestone',
      readTime: '2 min read',
      content: 'Thank you to our amazing community for making this possible...'
    },
    {
      id: 4,
      title: '🔧 New API Features Released',
      summary: 'Enhanced API with streaming responses and lower latency.',
      date: '2026-05-28',
      category: 'Product',
      readTime: '4 min read',
      content: 'Check out our new API documentation for details...'
    },
  ]);

  const [internships, setInternships] = useState([
    {
      id: 1,
      title: 'Software Engineering Intern - AI/ML',
      company: 'Proton Solutions',
      location: 'Remote / Bangalore',
      duration: '6 months',
      stipend: '₹30,000 - ₹50,000 / month',
      eligibility: 'B.Tech/M.Tech in CS/AI (3rd/4th year)',
      skills: ['React', 'Node.js', 'Python', 'AI/ML'],
      deadline: '2026-07-15',
      applyUrl: '#'
    },
    {
      id: 2,
      title: 'Frontend Development Intern',
      company: 'Proton Solutions',
      location: 'Remote',
      duration: '3 months',
      stipend: '₹25,000 - ₹40,000 / month',
      eligibility: 'Any graduate with web dev skills',
      skills: ['React', 'Tailwind CSS', 'JavaScript'],
      deadline: '2026-07-20',
      applyUrl: '#'
    },
    {
      id: 3,
      title: 'DevOps Intern',
      company: 'Proton Solutions',
      location: 'Bangalore (Hybrid)',
      duration: '6 months',
      stipend: '₹35,000 - ₹55,000 / month',
      eligibility: 'B.Tech/BE (3rd/4th year)',
      skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
      deadline: '2026-07-10',
      applyUrl: '#'
    },
    {
      id: 4,
      title: 'Technical Content Writer Intern',
      company: 'Proton Solutions',
      location: 'Remote',
      duration: '3 months',
      stipend: '₹20,000 - ₹30,000 / month',
      eligibility: 'Good English and tech knowledge',
      skills: ['Technical Writing', 'Blogging', 'SEO'],
      deadline: '2026-07-25',
      applyUrl: '#'
    },
  ]);

  const [hiring, setHiring] = useState([
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Proton Solutions',
      location: 'Bangalore (On-site)',
      type: 'Full-time',
      experience: '4-7 years',
      salary: '₹25L - ₹40L / year',
      skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
      description: 'Join our core engineering team to build next-gen AI platform.',
      applyUrl: '#'
    },
    {
      id: 2,
      title: 'AI/ML Engineer',
      company: 'Proton Solutions',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-5 years',
      salary: '₹20L - ₹35L / year',
      skills: ['Python', 'PyTorch', 'LLMs', 'RAG'],
      description: 'Work on cutting-edge AI models and agent frameworks.',
      applyUrl: '#'
    },
    {
      id: 3,
      title: 'Product Manager - AI Platform',
      company: 'Proton Solutions',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3-6 years',
      salary: '₹25L - ₹45L / year',
      skills: ['Product Strategy', 'AI/ML', 'Technical Background'],
      description: 'Lead product development for our AI agent platform.',
      applyUrl: '#'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'Proton Solutions',
      location: 'Remote',
      type: 'Full-time',
      experience: '3-6 years',
      salary: '₹20L - ₹38L / year',
      skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
      description: 'Build and maintain cloud infrastructure for AI services.',
      applyUrl: '#'
    },
  ]);

  const handleApply = (item) => {
    toast.success(`Application interest noted for ${item.title}! We'll contact you soon.`);
    // In production, redirect to application form or open modal
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const isDeadlineExpired = (deadline) => {
    return new Date(deadline) < new Date();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <div className="bg-grid"></div>
      <div className="bg-orbs">
        <div className="orb orb-cyan"></div>
        <div className="orb orb-violet"></div>
      </div>

      <div className="container-custom py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
              Announcements
            </h1>
            <p className="text-text-muted">Stay updated with latest news, internships, and career opportunities</p>
          </div>
          <Link to="/dashboard" className="btn-secondary text-sm">
            <i className="fa-solid fa-arrow-left mr-1"></i> Back to Dashboard
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab('news')}
            className={`px-6 py-3 text-sm font-medium transition-all ${
              activeTab === 'news'
                ? 'text-cyan border-b-2 border-cyan'
                : 'text-text-muted hover:text-white'
            }`}
          >
            <i className="fa-solid fa-newspaper mr-2"></i>
            News & Updates
          </button>
          <button
            onClick={() => setActiveTab('internships')}
            className={`px-6 py-3 text-sm font-medium transition-all ${
              activeTab === 'internships'
                ? 'text-cyan border-b-2 border-cyan'
                : 'text-text-muted hover:text-white'
            }`}
          >
            <i className="fa-solid fa-graduation-cap mr-2"></i>
            Internships
          </button>
          <button
            onClick={() => setActiveTab('hiring')}
            className={`px-6 py-3 text-sm font-medium transition-all ${
              activeTab === 'hiring'
                ? 'text-cyan border-b-2 border-cyan'
                : 'text-text-muted hover:text-white'
            }`}
          >
            <i className="fa-solid fa-briefcase mr-2"></i>
            Hiring
          </button>
        </div>

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="space-y-4">
            {news.map((item) => (
              <div key={item.id} className="glass-panel p-6 hover:border-cyan/30 transition-all">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="badge badge-cyan text-[10px]">{item.category}</span>
                      <span className="text-text-muted text-xs flex items-center gap-1">
                        <i className="fa-regular fa-calendar"></i>
                        {formatDate(item.date)}
                      </span>
                      <span className="text-text-muted text-xs flex items-center gap-1">
                        <i className="fa-regular fa-clock"></i>
                        {item.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-text-muted text-sm">{item.summary}</p>
                  </div>
                  <button 
                    onClick={() => toast.success('Full article coming soon!')}
                    className="btn-outline text-sm"
                  >
                    Read More <i className="fa-solid fa-arrow-right ml-1"></i>
                  </button>
                </div>
              </div>
            ))}
            
            {/* View All Link */}
            <div className="text-center pt-4">
              <button 
                onClick={() => toast.success('More news coming soon!')}
                className="text-cyan text-sm hover:underline"
              >
                View All News <i className="fa-solid fa-arrow-right ml-1"></i>
              </button>
            </div>
          </div>
        )}

        {/* Internships Tab */}
        {activeTab === 'internships' && (
          <div className="space-y-4">
            {internships.map((internship) => {
              const expired = isDeadlineExpired(internship.deadline);
              return (
                <div key={internship.id} className="glass-panel p-6 hover:border-cyan/30 transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="badge badge-cyan text-[10px]">{internship.company}</span>
                        <span className="text-text-muted text-xs flex items-center gap-1">
                          <i className="fa-solid fa-location-dot"></i>
                          {internship.location}
                        </span>
                        <span className="text-text-muted text-xs flex items-center gap-1">
                          <i className="fa-regular fa-clock"></i>
                          {internship.duration}
                        </span>
                        {expired && (
                          <span className="badge bg-red-500/20 text-red-400 text-[10px] border border-red-500/20">
                            Deadline Passed
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{internship.title}</h3>
                      <p className="text-text-muted text-sm mb-2">
                        <strong className="text-white">Stipend:</strong> {internship.stipend}
                      </p>
                      <p className="text-text-muted text-sm mb-2">
                        <strong className="text-white">Eligibility:</strong> {internship.eligibility}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {internship.skills.map((skill, idx) => (
                          <span key={idx} className="text-[10px] bg-white/5 px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="text-text-muted text-xs mt-3">
                        <i className="fa-regular fa-calendar mr-1"></i>
                        Apply by: {formatDate(internship.deadline)}
                      </p>
                    </div>
                    <button 
                      onClick={() => handleApply(internship)}
                      disabled={expired}
                      className={`btn-primary text-sm whitespace-nowrap ${expired ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {expired ? 'Expired' : 'Apply Now'} <i className="fa-solid fa-paper-plane ml-1"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Hiring Tab */}
        {activeTab === 'hiring' && (
          <div className="space-y-4">
            {hiring.map((job) => (
              <div key={job.id} className="glass-panel p-6 hover:border-cyan/30 transition-all">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="badge badge-cyan text-[10px]">{job.company}</span>
                      <span className="text-text-muted text-xs flex items-center gap-1">
                        <i className="fa-solid fa-location-dot"></i>
                        {job.location}
                      </span>
                      <span className="text-text-muted text-xs flex items-center gap-1">
                        <i className="fa-solid fa-briefcase"></i>
                        {job.type}
                      </span>
                      <span className="text-text-muted text-xs flex items-center gap-1">
                        <i className="fa-solid fa-chart-line"></i>
                        {job.experience}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{job.title}</h3>
                    <p className="text-text-muted text-sm mb-2">
                      <strong className="text-white">Salary:</strong> {job.salary}
                    </p>
                    <p className="text-text-muted text-sm mb-2">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="text-[10px] bg-white/5 px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleApply(job)}
                    className="btn-primary text-sm whitespace-nowrap"
                  >
                    Apply Now <i className="fa-solid fa-paper-plane ml-1"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

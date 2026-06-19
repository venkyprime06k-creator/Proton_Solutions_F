import React from 'react';
import { Link } from 'react-router-dom';

export default function FeaturesPage() {
  const features = [
    {
      category: "Agent Capabilities",
      items: [
        { icon: "fa-robot", title: "Autonomous Agents", description: "Deploy agents that can reason, plan, and execute complex tasks without human intervention." },
        { icon: "fa-tasks", title: "Multi-Step Workflows", description: "Create complex workflows with branching logic, conditionals, and parallel execution." },
        { icon: "fa-code", title: "Code Execution", description: "Safe, sandboxed code execution environment for Python, JavaScript, and more." },
      ]
    },
    {
      category: "Memory & Context",
      items: [
        { icon: "fa-database", title: "Persistent Vector Memory", description: "Long-term memory that persists across conversations and sessions." },
        { icon: "fa-search", title: "Semantic Search", description: "Intelligent retrieval of relevant context from your knowledge base." },
        { icon: "fa-sync-alt", title: "Real-time Updates", description: "Memory updates in real-time as new information becomes available." },
      ]
    },
    {
      category: "Model Orchestration",
      items: [
        { icon: "fa-layer-group", title: "Multi-Model Routing", description: "Route requests to the best model based on cost, speed, or capability." },
        { icon: "fa-chart-bar", title: "Cost Optimization", description: "Intelligent model selection to minimize costs while maintaining quality." },
        { icon: "fa-random", title: "A/B Testing", description: "Test and compare different models and prompts in production." },
      ]
    },
    {
      category: "Enterprise Security",
      items: [
        { icon: "fa-shield-alt", title: "SOC2 Compliance", description: "Enterprise-grade security with regular audits and certifications." },
        { icon: "fa-lock", title: "End-to-End Encryption", description: "All data encrypted at rest and in transit with AES-256." },
        { icon: "fa-user-tag", title: "RBAC", description: "Fine-grained role-based access control for teams." },
      ]
    },
    {
      category: "Developer Tools",
      items: [
        { icon: "fa-terminal", title: "CLI & SDKs", description: "Command-line tools and SDKs for Python, JavaScript, and more." },
        { icon: "fa-chart-line", title: "Real-time Analytics", description: "Detailed insights into usage, latency, and performance." },
        { icon: "fa-bug", title: "Debugging Tools", description: "Comprehensive logging and debugging capabilities." },
      ]
    },
    {
      category: "Deployment",
      items: [
        { icon: "fa-cloud", title: "Cloud Managed", description: "Fully managed, auto-scaling infrastructure with 99.99% uptime." },
        { icon: "fa-server", title: "Self-Hosted", description: "Deploy on your own infrastructure for complete control." },
        { icon: "fa-handshake", title: "Hybrid Deployment", description: "Flexible deployment options to meet your needs." },
      ]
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
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Powerful Features for <span className="gradient-text">AI Development</span></h1>
          <p className="text-text-muted text-lg">Everything you need to build, deploy, and scale production-ready AI agents.</p>
        </div>

        {features.map((section, idx) => (
          <div key={idx} className="mb-16">
            <h2 className="text-2xl font-bold font-display mb-8">{section.category}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {section.items.map((item, itemIdx) => (
                <div key={itemIdx} className="glass-card p-6">
                  <div className="w-12 h-12 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center mb-4">
                    <i className={`fa-solid ${item.icon} text-cyan text-xl`}></i>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-text-muted text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-12">
          <Link to="/pricing" className="btn-primary">View Pricing <i className="fa-solid fa-arrow-right ml-1"></i></Link>
        </div>
      </div>
    </div>
  );
}

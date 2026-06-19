import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useChatStore } from '../stores/chatStore';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

marked.setOptions({ breaks: true, gfm: true, headerIds: false, mangle: false });

const renderMarkdown = (content) => {
  try {
    const html = marked(content);
    return { __html: DOMPurify.sanitize(html, { 
      ALLOWED_TAGS: ['p','br','strong','em','code','pre','ul','li','a'], 
      ALLOWED_ATTR: ['href','target'] 
    }) };
  } catch (e) {
    return { __html: DOMPurify.sanitize(content) };
  }
};

// Model tiers configuration - Only Groq (Normal) and OpenRouter (Medium) are active
const MODEL_TIERS = {
  normal: {
    id: 'proton-solutions-basic-groq',  // Using Groq for Normal tier
    name: 'Proton Solutions Basic',
    displayName: 'Normal (Basic)',
    description: 'Fast responses for everyday tasks. Powered by Hydra 3.2 8B..',
    icon: 'fa-shield',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    features: ['Fast responses', 'Everyday tasks', 'Free to use', 'Powered by Groq'],
    isActive: true,
    provider: 'groq'
  },
  medium: {
    id: 'proton-solutions-pro',  // Using OpenRouter for Medium tier
    name: 'Proton Solutions Pro',
    displayName: 'Medium (Pro)',
    description: 'Balanced speed and intelligence. Powered by Hydra 3.0 8B.',
    icon: 'fa-chart-line',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    features: ['Balanced performance', 'Better reasoning', '1,500 tokens', 'Powered by OpenRouter'],
    isActive: true,
    provider: 'openrouter'
  },
  high: {
    id: 'proton-solutions-advanced',
    name: 'Proton Solutions Advanced',
    displayName: 'High (Advanced)',
    description: 'Complex reasoning and high accuracy. Powered by Gemini 2.5.',
    icon: 'fa-brain',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    features: ['Gemini 2.5 Flash', 'Complex reasoning', 'High accuracy', 'Coding helper'],
    isActive: true,
    provider: 'openrouter'
  },
  enterprise: {
    id: 'proton-solutions-enterprise',
    name: 'Proton Solutions Enterprise',
    displayName: 'Enterprise (Ultra)',
    description: 'Most powerful model for complex enterprise tasks. Powered by Claude 3.5 / GPT-4o.',
    icon: 'fa-crown',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    features: ['Claude/GPT-4o', 'Enterprise grade', 'Maximum accuracy', 'Advanced capabilities'],
    isActive: true,
    provider: 'openai'
  },
  uncensored: {
    id: 'proton-solutions-uncensored',
    name: 'Proton Solutions Uncensored',
    displayName: 'Uncensored (No Filters)',
    description: 'Unfiltered responses. Powered by Dolphin Mixtral. Use with caution.',
    icon: 'fa-unlock-alt',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
    features: ['Dolphin Mixtral', 'No content filters', 'Creative responses', 'Use responsibly'],
    isActive: true,
    provider: 'openrouter'
  }
};

export default function ChatPage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const {
    conversations,
    currentConversation,
    messages,
    isLoading,
    isStreaming,
    fetchConversations,
    loadConversation,
    createNewConversation,
    deleteConversation,
    sendMessage,
    hasMoreConversations,
  } = useChatStore();

  const [inputMessage, setInputMessage] = useState('');
  const [selectedTier, setSelectedTier] = useState('normal');
  const [selectedModel, setSelectedModel] = useState(MODEL_TIERS.normal.id);
  const [showModelSelector, setShowModelSelector] = useState(false);
  const chatEndRef = useRef(null);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    fetchConversations(true);
    return () => {};
  }, [fetchConversations]);

  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    } else {
      useChatStore.setState({ currentConversation: null, messages: [] });
    }
  }, [conversationId, loadConversation]);

  useEffect(() => {
    if (currentConversation) {
      for (const [tierKey, tierData] of Object.entries(MODEL_TIERS)) {
        if (tierData.id === currentConversation.model) {
          setSelectedTier(tierKey);
          setSelectedModel(currentConversation.model);
          break;
        }
      }
    }
  }, [currentConversation]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isStreaming]);

  const handleTierChange = (tierKey) => {
    const tier = MODEL_TIERS[tierKey];
    
    // Check if tier is active
    if (!tier.isActive) {
      toast((t) => (
        <div>
          <p className="font-bold text-purple-400">🚀 Coming Soon!</p>
          <p className="text-xs text-text-muted">{tier.displayName} will be available in the next update. Please use Basic or Pro tiers for now.</p>
        </div>
      ), { duration: 5000 });
      return;
    }
    
    setSelectedTier(tierKey);
    setSelectedModel(tier.id);
    
    if (tier.id.includes('basic')) {
      toast.success(`⚡ ${tier.displayName} mode activated! Fast responses via Groq/Llama.`);
    } else if (tier.id.includes('pro')) {
      toast.success(`🌐 ${tier.displayName} mode activated! Powered by Llama 3.3 70B.`);
    } else if (tier.id.includes('advanced')) {
      toast.success(`🧠 ${tier.displayName} mode activated! Powered by Gemini 2.5 Flash.`);
    } else if (tier.id.includes('enterprise')) {
      toast.success(`👑 ${tier.displayName} mode activated! Powered by Claude 3.5 / GPT-4o.`);
    } else if (tier.id.includes('uncensored')) {
      toast.success(`🔓 ${tier.displayName} mode activated! Uncensored Dolphin selected.`);
    }
  };

  const handleCreateChat = async () => {
    const currentTierData = MODEL_TIERS[selectedTier];
    
    if (!currentTierData.isActive) {
      toast.error('This model is coming soon! Please select Basic or Pro tier.');
      return;
    }
    
    try {
      const chat = await createNewConversation('New Chat', selectedModel);
      navigate(`/chat/${chat.id}`);
      toast.success(`New ${currentTierData.displayName} conversation started.`);
    } catch (error) {
      console.error('Create chat error:', error);
      toast.error('Failed to create new chat.');
    }
  };

  const handleDeleteChat = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this conversation?')) return;
    try {
      await deleteConversation(id);
      toast.success('Conversation deleted.');
      if (currentConversation?.id === id) navigate('/chat');
    } catch (error) {
      console.error('Delete chat error:', error);
      toast.error('Failed to delete conversation.');
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isStreaming || isSending) return;
    
    const currentTierData = MODEL_TIERS[selectedTier];
    
    if (!currentTierData.isActive) {
      toast.error('This model is coming soon! Please select Basic or Pro tier.');
      return;
    }
    
    const text = inputMessage;
    setInputMessage('');
    setIsSending(true);

    try {
      let activeId = currentConversation?.id;
      if (!activeId) {
        const newChat = await createNewConversation(text.slice(0, 30), selectedModel);
        activeId = newChat.id;
        navigate(`/chat/${newChat.id}`);
      }
      await sendMessage(activeId, text, selectedModel);
    } catch (err) {
      console.error('Send message error:', err);
      toast.error('Failed to send prompt.');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const handleScroll = useCallback((e) => {
    const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 100 && hasMoreConversations && !isLoading) {
      fetchConversations(false);
    }
  }, [hasMoreConversations, isLoading, fetchConversations]);

  const currentTier = MODEL_TIERS[selectedTier];

  // Show loading if not initialized
  if (!user) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-text-main flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 bg-[#06080d] flex flex-col shrink-0 h-full">
        <div className="p-4 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <Link to="/dashboard" className="flex items-center gap-2 font-display font-bold text-white text-sm">
              <i className="fa-solid fa-arrow-left"></i> Console Dashboard
            </Link>
            <span className="text-[10px] bg-cyan/15 border border-cyan/30 text-cyan px-2 py-0.5 rounded font-bold uppercase">
              {user?.plan || 'Free'}
            </span>
          </div>
          <button onClick={handleCreateChat} className="btn-gradient w-full justify-center text-sm font-semibold rounded-lg py-2.5 flex items-center gap-2">
            <i className="fa-solid fa-plus"></i> New Conversation
          </button>
        </div>

        <div className="flex-grow overflow-y-auto px-2 space-y-1" onScroll={handleScroll}>
          {isLoading && conversations.length === 0 ? (
            <div className="text-center py-8 text-xs text-text-muted">Loading chats...</div>
          ) : conversations.length > 0 ? (
            conversations.map((chat) => (
              <div key={chat.id} onClick={() => navigate(`/chat/${chat.id}`)} className={`group flex justify-between items-center px-4 py-3 rounded-lg text-sm cursor-pointer transition-all ${currentConversation?.id === chat.id ? 'bg-cyan/10 border border-cyan/20 text-cyan font-semibold' : 'text-text-muted hover:bg-white/[0.02] hover:text-white border border-transparent'}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <i className="fa-solid fa-message text-xs shrink-0 opacity-70"></i>
                  <span className="truncate">{chat.title || 'Untitled'}</span>
                </div>
                <button onClick={(e) => handleDeleteChat(e, chat.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-400 p-1 rounded shrink-0 transition-opacity" aria-label="Delete">
                  <i className="fa-solid fa-trash-can text-xs"></i>
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-xs text-text-muted">No conversations.<br/>Start a new chat!</div>
          )}
          {hasMoreConversations && <div className="text-center py-2 text-xs text-cyan">Loading more...</div>}
        </div>

        <div className="p-4 border-t border-white/5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white uppercase text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-white truncate">{user?.name}</span>
              <span className="text-[10px] text-text-muted truncate">{user?.email}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/settings" className="btn-ghost flex-grow justify-center py-1.5 text-xs rounded-lg"><i className="fa-solid fa-gear"></i> Settings</Link>
            <button onClick={() => { useAuthStore.getState().logout(); navigate('/'); }} className="btn-ghost text-red-400 border-red-500/10 hover:border-red-500/30 hover:bg-red-500/5 px-3 py-1.5 text-xs rounded-lg"><i className="fa-solid fa-right-from-bracket"></i></button>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-grow flex flex-col h-full bg-[#090c13] relative">
        <header className="p-4 border-b border-white/5 bg-[#0c101a] flex flex-col shrink-0 gap-3">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold text-white truncate">{currentConversation?.title || 'Proton Solutions AI Studio'}</h2>
              <p className="text-[10px] text-text-muted">
                {currentTier.isActive 
                  ? `Active: ${currentTier.provider === 'groq' ? '⚡ Groq (Fast)' : '🌐 OpenRouter (Llama 3.1)'}` 
                  : '🚀 Coming Soon'}
              </p>
            </div>
            <button 
              onClick={() => setShowModelSelector(!showModelSelector)}
              className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-medium hover:border-cyan transition-colors"
            >
              <i className={`fa-solid ${currentTier.icon} ${currentTier.color}`}></i>
              <span>{currentTier.displayName}</span>
              <i className="fa-solid fa-chevron-down text-[10px]"></i>
            </button>
          </div>
          
          {/* Model Tier Selector Dropdown */}
          {showModelSelector && (
            <div className="absolute top-16 right-4 z-50 w-96 bg-[#141826] border border-white/10 rounded-lg shadow-xl overflow-hidden max-h-[80vh] overflow-y-auto">
              <div className="p-3 border-b border-white/10 sticky top-0 bg-[#141826]">
                <h3 className="text-sm font-bold text-white">Select AI Model Tier</h3>
                <p className="text-[10px] text-text-muted">Basic (Hydra) and Pro (Hydra 3.2) are available now</p>
              </div>
              <div className="divide-y divide-white/10">
                {Object.entries(MODEL_TIERS).map(([key, tier]) => (
                  <button
                    key={key}
                    onClick={() => {
                      handleTierChange(key);
                      setShowModelSelector(false);
                    }}
                    className={`w-full p-4 text-left hover:bg-white/5 transition-all ${selectedTier === key ? 'bg-white/5' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg ${tier.bgColor} border ${tier.borderColor} flex items-center justify-center`}>
                        <i className={`fa-solid ${tier.icon} ${tier.color} text-lg`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${tier.color}`}>{tier.displayName}</span>
                          {selectedTier === key && <i className="fa-solid fa-check text-cyan text-xs"></i>}
                          {!tier.isActive && (
                            <span className="text-[8px] bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded-full">Coming Soon</span>
                          )}
                          {tier.isActive && tier.provider === 'groq' && (
                            <span className="text-[8px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full">Active</span>
                          )}
                          {tier.isActive && tier.provider === 'openrouter' && (
                            <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded-full">Active</span>
                          )}
                        </div>
                        <p className="text-xs text-text-muted mt-0.5">{tier.description}</p>
                        {tier.warning && (
                          <p className="text-[10px] text-orange-400 mt-1">{tier.warning}</p>
                        )}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {tier.features.map((feature, idx) => (
                            <span key={idx} className="text-[9px] bg-white/5 px-1.5 py-0.5 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {messages.length > 0 ? (
            messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 max-w-3xl mx-auto ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role !== 'user' && <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan to-violet text-[#060913] flex items-center justify-center shrink-0"><i className="fa-solid fa-robot"></i></div>}
                <div className="flex flex-col gap-1 max-w-[85%]">
                  <div className={`rounded-xl px-4 py-3 text-sm leading-relaxed border ${msg.role === 'user' ? 'bg-cyan/10 border-cyan/20 text-text-main rounded-tr-none' : 'bg-white/[0.02] border-white/5 text-text-main rounded-tl-none'}`} dangerouslySetInnerHTML={renderMarkdown(msg.content)} />
                  <span className="text-[10px] text-text-muted pl-1">{msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString() : ''}</span>
                </div>
                {msg.role === 'user' && <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-white flex items-center justify-center shrink-0">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>}
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan to-violet flex items-center justify-center mb-4">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-xl font-bold text-white">Proton Solutions AI Studio</h3>
              <p className="text-text-muted text-sm mt-2 max-w-sm">
                Select a model tier below and start your AI conversation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                {Object.entries(MODEL_TIERS).map(([key, tier]) => (
                  <button
                    key={key}
                    onClick={() => handleTierChange(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedTier === key ? `${tier.bgColor} ${tier.borderColor} border ${tier.color}` : 'bg-white/5 border border-white/10 text-text-muted hover:text-white'}`}
                  >
                    <i className={`fa-solid ${tier.icon} mr-1`}></i>
                    {tier.displayName}
                    {!tier.isActive && <span className="ml-1 text-[8px]">(Soon)</span>}
                  </button>
                ))}
              </div>
              <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-xs text-text-muted">
                  ✅ <span className="text-green-400">Basic (Groq)</span> and <span className="text-blue-400">Pro (OpenRouter)</span> are active now!
                </p>
              </div>
            </div>
          )}
          {isStreaming && messages[messages.length-1]?.role !== 'assistant' && (
            <div className="flex gap-4 max-w-3xl mx-auto items-start">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan to-violet text-[#060913] flex items-center justify-center"><i className="fa-solid fa-robot"></i></div>
              <div className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3 flex gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-cyan animate-bounce delay-150"></span>
                <span className="w-2 h-2 rounded-full bg-cyan animate-bounce delay-300"></span>
                <span className="text-xs text-text-muted ml-2">AI is thinking...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <footer className="p-4 border-t border-white/5 bg-[#0c101a] shrink-0">
          <form onSubmit={handleSend} className="max-w-3xl mx-auto flex items-end gap-3 bg-white/5 border border-white/10 rounded-xl p-3 focus-within:border-cyan transition-all">
            <textarea 
              rows="1" 
              required 
              value={inputMessage} 
              onChange={(e) => setInputMessage(e.target.value)} 
              onKeyDown={handleKeyDown} 
              placeholder={currentTier.isActive ? `Ask ${currentTier.displayName} model...` : "This model is coming soon. Please select Basic or Pro tier."} 
              maxLength="500" 
              disabled={!currentTier.isActive}
              className="w-full bg-transparent border-none outline-none resize-none text-sm text-white max-h-32 placeholder:text-text-muted py-1 disabled:opacity-50" 
            />
            <button 
              type="submit" 
              disabled={isStreaming || isSending || !inputMessage.trim() || !currentTier.isActive} 
              className="btn-gradient p-2.5 rounded-lg flex items-center justify-center w-9 h-9 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <i className="fa-solid fa-arrow-up"></i>
            </button>
          </form>
          <div className="max-w-3xl mx-auto mt-2 flex justify-between text-[10px] text-text-muted px-1">
            <span className="flex items-center gap-2">
              <i className={`fa-solid ${currentTier.icon} ${currentTier.color}`}></i>
              <span>
                {currentTier.isActive 
                  ? `${currentTier.displayName} - ${currentTier.provider === 'groq' ? '⚡ Groq (Fast)' : '🌐 OpenRouter (Llama 3.1)'}` 
                  : '🚀 Coming Soon'}
              </span>
            </span>
            <span>{inputMessage.length}/500 characters</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

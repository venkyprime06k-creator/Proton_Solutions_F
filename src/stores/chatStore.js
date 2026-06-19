import { create } from 'zustand';
import api from '../lib/api';

export const useChatStore = create((set, get) => ({
  conversations: [],
  currentConversation: null,
  messages: [],
  isLoading: false,
  isStreaming: false,
  hasMoreConversations: false,
  conversationsOffset: 0,
  conversationsLimit: 20,

  fetchConversations: async (reset = true) => {
    const { conversationsOffset, conversationsLimit } = get();
    const offset = reset ? 0 : conversationsOffset;
    set({ isLoading: true });
    try {
      const response = await api.get(`/chat/conversations?limit=${conversationsLimit}&offset=${offset}`);
      const newConversations = response.data;
      set((state) => ({
        conversations: reset ? newConversations : [...state.conversations, ...newConversations],
        conversationsOffset: offset + newConversations.length,
        hasMoreConversations: newConversations.length === conversationsLimit,
        isLoading: false,
      }));
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
      set({ isLoading: false });
    }
  },

  loadConversation: async (conversationId) => {
    set({ isLoading: true });
    try {
      const response = await api.get(`/chat/conversations/${conversationId}`);
      set({
        currentConversation: response.data.conversation,
        messages: response.data.messages,
        isLoading: false,
      });
    } catch (error) {
      console.error('Failed to load conversation:', error);
      set({ isLoading: false });
    }
  },

  createNewConversation: async (title, model) => {
    try {
      const response = await api.post('/chat/conversations', { title, model });
      const newConversation = response.data;
      set((state) => ({
        conversations: [newConversation, ...state.conversations],
        currentConversation: newConversation,
        messages: [],
      }));
      return newConversation;
    } catch (error) {
      console.error('Failed to create conversation:', error);
      throw error;
    }
  },

  deleteConversation: async (conversationId) => {
    try {
      await api.delete(`/chat/conversations/${conversationId}`);
      set((state) => {
        const conversations = state.conversations.filter((c) => c.id !== conversationId);
        const currentConversation = state.currentConversation?.id === conversationId ? null : state.currentConversation;
        const messages = state.currentConversation?.id === conversationId ? [] : state.messages;
        return { conversations, currentConversation, messages };
      });
    } catch (error) {
      console.error('Failed to delete conversation:', error);
      throw error;
    }
  },

  sendMessage: async (conversationId, content, model) => {
    const { messages, currentConversation } = get();
    
    const token = localStorage.getItem('token');
    
    if (!token) {
      console.error('No authentication token found');
      throw new Error('Please login again');
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };

    const assistantMessageId = Date.now() + 1;
    const assistantPlaceholder = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      createdAt: new Date().toISOString(),
    };

    set({ messages: [...messages, userMessage, assistantPlaceholder], isStreaming: true });

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const cleanApiUrl = apiUrl.replace(/\/+$/, '');
      const response = await fetch(`${cleanApiUrl}/chat/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId,
          content,
          model: model || currentConversation?.model || 'proton-solutions-basic',
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
          throw new Error('Session expired. Please login again.');
        }
        const errorText = await response.text();
        throw new Error(`Failed to send message: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assistantContent = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data: ')) continue;
          const rawData = trimmed.slice(6);
          try {
            const parsed = JSON.parse(rawData);
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.chunk) {
              assistantContent += parsed.chunk;
              set((state) => ({
                messages: state.messages.map((msg) =>
                  msg.id === assistantMessageId ? { ...msg, content: assistantContent } : msg
                ),
              }));
            }
            if (parsed.done) {
              set((state) => ({
                currentConversation: {
                  ...state.currentConversation,
                  id: parsed.conversationId,
                  title: parsed.title,
                },
                messages: state.messages.map((msg) =>
                  msg.id === assistantMessageId ? { ...msg, id: parsed.messageId, content: assistantContent } : msg
                ),
              }));
              get().fetchConversations();
            }
          } catch (e) {
            console.error('Parse error', e);
          }
        }
      }
    } catch (error) {
      console.error('Send message error:', error);
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === assistantMessageId ? { ...msg, content: `Error: ${error.message}` } : msg
        ),
      }));
    } finally {
      set({ isStreaming: false });
    }
  },
}));

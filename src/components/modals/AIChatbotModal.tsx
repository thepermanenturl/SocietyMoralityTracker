import React, { useState, useEffect, useRef } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { X, Send, Bot, User, Sparkles, Loader2, Layers, Trash2, BrainCircuit, Copy, Check, Star, Sprout, Trophy, Zap } from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';
import { SocraticMessageRenderer } from '../chat/SocraticMessageRenderer';
import { cleanCardTitle, getStanceQuickReplyChips } from '../../utils/newsFormatting';
import { useSocratesChat, getBrainBaseUrl } from '../../hooks/useSocratesChat';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const AIChatbotModal: React.FC = () => {
  const {
    isChatOpen,
    toggleChat,
    searchQuery,
    selectedNode,
    setAiMatchedNodeIds,
    setHighlightRationale,
    chatInputPrompt,
    setChatInputPrompt,
    cardQueue,
    removeCardFromQueue,
    clearCardQueue,
    chatMessages,
    addChatMessage,
    isDarkMode,
    sessionUUID,
    userPoliticalIdentity,
    abTestPersona,
    selectedNewsItem,
    stanceType,
    convictionScore,
    setConvictionScore,
    audienceMode,
    incrementDialecticalChat,
    setDialecticalConvictionReviewed,
    pendingAutoSend,
    triggerAutoSendInquiry
  } = useMoralityStore();

  const messages = chatMessages;
  const [input, setInput] = useState('');
  const {
    sendMessage,
    loading,
    error,
    clearError,
    activeModelName,
    setActiveModelName,
    isConnected,
    setIsConnected
  } = useSocratesChat({ fallbackSessionId: 'socrates-session', defaultExpert: true });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showStatusToast, setShowStatusToast] = useState(false);
  const [statusToastMsg, setStatusToastMsg] = useState('');
  const prevConnectedRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (prevConnectedRef.current !== null && prevConnectedRef.current !== isConnected) {
      setStatusToastMsg(
        isConnected
          ? (audienceMode === 'child' ? "Goodness Guide connected & online!" : "Socrates AI Core connected & online.")
          : "Socrates AI Core offline. Reconnecting..."
      );
      setShowStatusToast(true);
      const timer = setTimeout(() => setShowStatusToast(false), 4000);
      return () => clearTimeout(timer);
    }
    prevConnectedRef.current = isConnected;
  }, [isConnected, audienceMode]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  // Connection health check
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const baseUrl = getBrainBaseUrl();
        const endpoint = baseUrl ? `${baseUrl.replace(/\/$/, '')}/api/health` : '/api/health';
        const res = await axios.get(endpoint, { timeout: 3500 });
        setIsConnected(res.status === 200);
        if (res.data?.model) {
          setActiveModelName(res.data.model);
        } else if (res.data?.models_loaded?.includes('expert_7b')) {
          setActiveModelName('Local Qwen / Socrates 7B');
        } else if (endpoint.includes('8000') || !baseUrl) {
          setActiveModelName('Local Qwen 1.5B (Zero-Credit)');
        } else {
          setActiveModelName('Gemini 2.5 Flash');
        }
      } catch (e) {
        setIsConnected(false);
      }
    };

    if (isChatOpen) {
      checkConnection();
      const interval = setInterval(checkConnection, 10000);
      return () => clearInterval(interval);
    }
  }, [isChatOpen]);

  useEffect(() => {
    if (searchQuery) {
      setInput(searchQuery);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (chatInputPrompt) {
      setInput(chatInputPrompt);
    }
  }, [chatInputPrompt]);


  const handleRateConviction = async (score: number) => {
    setConvictionScore(score);
    setDialecticalConvictionReviewed(true);
    try {
      const baseUrl = getBrainBaseUrl();
      await axios.post(`${baseUrl}/api/sessions/${sessionUUID}/terminate`, {
        human_score: score,
        target_news_id: selectedNewsItem?.id || 'news-general',
        ab_persona: abTestPersona || 'socratic_gentle',
        political_identity: userPoliticalIdentity || 'apolitical',
        turns: chatMessages.length
      });
    } catch (e) {
      console.error("Failed to submit conviction rating:", e);
    }
  };

  useEffect(() => {
    const sendTerminationBeacon = () => {
      try {
        const baseUrl = getBrainBaseUrl();
        const url = `${baseUrl}/api/sessions/${sessionUUID}/terminate`;
        const data = JSON.stringify({
          human_score: convictionScore,
          target_news_id: selectedNewsItem?.id || 'news-general',
          ab_persona: abTestPersona || 'socratic_gentle',
          political_identity: userPoliticalIdentity || 'apolitical',
          turns: chatMessages.length
        });
        // Use text/plain for CORS-simple beacon that browser does not drop on unload
        if (navigator.sendBeacon) {
          const blob = new Blob([data], { type: 'text/plain' });
          navigator.sendBeacon(url, blob);
        } else {
          fetch(url, { method: 'POST', body: data, headers: { 'Content-Type': 'text/plain' }, keepalive: true });
        }
      } catch (e) {}
    };

    window.addEventListener('pagehide', sendTerminationBeacon);
    window.addEventListener('beforeunload', sendTerminationBeacon);
    return () => {
      window.removeEventListener('pagehide', sendTerminationBeacon);
      window.removeEventListener('beforeunload', sendTerminationBeacon);
    };
  }, [sessionUUID, convictionScore, selectedNewsItem, abTestPersona, userPoliticalIdentity, chatMessages.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
    return () => clearTimeout(timer);
  }, [chatMessages, loading]);

  // Automatically execute and dispatch inquiries triggered from actions
  useEffect(() => {
    if (pendingAutoSend) {
      const inquiry = pendingAutoSend;
      triggerAutoSendInquiry(null);
      setInput('');
      setChatInputPrompt('');
      sendMessage(inquiry.prompt, inquiry.customSystemPrompt, inquiry.inquiryCard).catch((err: any) => {
        console.error('Auto-inquiry failed:', err);
      });
      incrementDialecticalChat();
    }
  }, [pendingAutoSend, sendMessage, triggerAutoSendInquiry, incrementDialecticalChat, setChatInputPrompt]);

  if (!isChatOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsgText = input.trim();
    setInput('');
    setChatInputPrompt('');

    try {
      await sendMessage(userMsgText);
      incrementDialecticalChat();
    } catch (err) {
      console.error("AI call failed:", err);
    }
  };

  const quickReplyChips = audienceMode === 'child'
    ? []
    : selectedNewsItem 
    ? getStanceQuickReplyChips(selectedNewsItem, userPoliticalIdentity, stanceType)
    : selectedNode
    ? [
        `What are the practical real-world limits of [${selectedNode.id}]?`,
        `How does [${selectedNode.id}] balance against competing collective needs?`,
        `Give a concrete governance dilemma where [${selectedNode.id}] was tested.`
      ]
    : [
        "Walk me through the causal mechanisms of policy execution.",
        "What foundational moral axioms (A1-A6, E1-E12) are in tension here?",
        "How do we balance individual agency with collective societal security?"
      ];

  return (
    <aside className={`fixed top-16 left-0 w-full max-w-full sm:w-[440px] h-[calc(100vh-64px)] ${isDarkMode ? 'bg-stone-900/95 border-amber-900/40 text-stone-100' : 'bg-[#f0ece4]/95 border-orange-900/25 text-stone-900'} backdrop-blur-xl border-r z-50 flex flex-col shadow-2xl transition-all duration-300`}>
      {/* Header */}
      <div className="p-4 border-b border-amber-900/30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`p-1.5 ${audienceMode === 'child' ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400' : 'bg-amber-950/80 border-amber-800 text-amber-400'} border rounded-lg relative`}>
            {audienceMode === 'child' ? <Sprout className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5 font-serif-axiom">
                <span>{audienceMode === 'child' ? "Goodness Guide (Kid's Mentor)" : "Socrates AI Agent"}</span>
                <Sparkles className={`w-3.5 h-3.5 ${audienceMode === 'child' ? 'text-emerald-400' : 'text-amber-400'} animate-pulse`} />
              </h2>
              {/* Agent Connection Status Light */}
              <span className="flex items-center gap-1 bg-stone-950 px-2 py-0.5 rounded-full border border-amber-900/40 text-[10px] font-bold">
                <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse shadow-md shadow-emerald-500' : 'bg-rose-500'}`}></span>
                <span className={isConnected ? 'text-emerald-400' : 'text-rose-400'}>
                  {isConnected ? 'Online' : 'Offline'}
                </span>
              </span>
            </div>
            <p className={`text-[10px] ${audienceMode === 'child' ? 'text-emerald-400' : 'text-amber-400'} font-semibold`}>
              {audienceMode === 'child' ? 'Gentle & Simple Words • Kid-Friendly Values' : `${activeModelName} • Dialectical Guide & Moral Reframing`}
            </p>
          </div>
        </div>
        <button
          onClick={() => toggleChat(false)}
          className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          title="Close AI Sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Adult Dialectical Exploration Challenge Banner */}
      {stanceType && selectedNewsItem && audienceMode !== 'child' && (
        <div className={`px-4 py-2.5 text-xs flex items-center justify-between border-b ${
          stanceType === 'proud'
            ? 'bg-amber-950/40 border-amber-800/60 text-amber-200'
            : 'bg-rose-950/40 border-rose-800/60 text-rose-200'
        }`}>
          <div className="flex items-center gap-2 truncate mr-2">
            {stanceType === 'proud' ? (
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Zap className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span className="text-[11px] font-bold truncate">
              {stanceType === 'proud' 
                ? `Dialectical Exploration: Examining causal mechanisms & trade-offs in "${cleanCardTitle(selectedNewsItem.title)}"`
                : `Dialectical Exploration: Examining ground realities & moral stakes in "${cleanCardTitle(selectedNewsItem.title)}"`}
            </span>
          </div>
          <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border shrink-0 ${
            stanceType === 'proud'
              ? 'bg-amber-900/80 border-amber-600/80 text-amber-200'
              : 'bg-rose-900/80 border-rose-600/80 text-rose-200'
          }`}>
            {stanceType === 'proud' ? 'Examining Trade-Offs' : 'Examining Moral Stakes'}
          </span>
        </div>
      )}

      {/* Selected Node Context Chip */}
      {selectedNode && (
        <div className="px-4 py-2 bg-stone-950 border-b border-amber-900/30 text-xs flex items-center justify-between">
          <span className="text-stone-400 text-[10px]">Context Lock:</span>
          <span className="font-extrabold text-amber-400 text-[11px] truncate max-w-[280px]">
            [{selectedNode.id}] {selectedNode.title}
          </span>
        </div>
      )}

      {/* Multi-Card Comparison Queue Chips */}
      {cardQueue.length > 0 && (
        <div className="p-3 bg-stone-950 border-b border-amber-900/30 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold text-amber-400">
            <span className="flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>Multi-Card Comparison Queue ({cardQueue.length}/3):</span>
            </span>
            <button
              onClick={clearCardQueue}
              className="text-stone-400 hover:text-rose-400 flex items-center gap-0.5"
            >
              <span>Clear Queue</span>
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cardQueue.map((item) => (
              <span
                key={item.id}
                className="text-[10px] font-extrabold bg-stone-900 border border-amber-900/40 text-stone-200 px-2 py-1 rounded-lg flex items-center gap-1 max-w-[200px] truncate"
              >
                <span className="text-amber-400 uppercase text-[9px]">[{item.type}]</span>
                <span className="truncate">{item.title}</span>
                <button
                  onClick={() => removeCardFromQueue(item.id)}
                  className="text-stone-400 hover:text-rose-400 ml-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => {
          let cleanMessage = m.text;
          if (cleanMessage.includes('<think>')) {
            if (cleanMessage.includes('</think>')) {
              cleanMessage = cleanMessage.split('</think>').slice(1).join('</think>').trim();
            } else {
              cleanMessage = cleanMessage.replace('<think>', '').trim();
            }
          }

          if (!cleanMessage || cleanMessage.trim().length === 0) {
            return null;
          }

          return (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className={`w-7 h-7 rounded-lg ${audienceMode === 'child' ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400' : 'bg-amber-950/80 border-amber-800 text-amber-400'} border flex items-center justify-center shrink-0 mt-1`}>
                  {audienceMode === 'child' ? <Sprout className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
              )}

              <div className="max-w-[88%]">
                <SocraticMessageRenderer
                  content={cleanMessage}
                  sender={m.sender}
                  timestamp={m.timestamp}
                  messageId={m.id}
                  inquiryCard={m.inquiryCard}
                  matchedNodeIds={m.matchedNodeIds}
                  showTreeButton={true}
                  showTensionMeter={true}
                  onCopy={(text) => handleCopy(m.id, text)}
                />
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-stone-800 border border-amber-900/40 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {audienceMode === 'child' && messages.length <= 2 && (
          <div className="p-3 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2 my-2">
            <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Questions you can ask:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Why should we share with others? 🍪",
                "What does 'Do Not Hurt' mean? 🐾",
                "How can I help a sad friend? 🤝",
                "Why is it important to tell the truth? ✨"
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setInput(q)}
                  className="text-[11px] bg-stone-900 hover:bg-emerald-950/60 border border-emerald-900/50 hover:border-emerald-500/70 text-emerald-200 px-2.5 py-1 rounded-lg transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-amber-400 bg-stone-950 border border-amber-900/40 rounded-xl p-3 w-fit">
            <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
            <span>{audienceMode === 'child' ? "Goodness Guide is thinking..." : "Socrates CoT reasoning in progress..."}</span>
          </div>
        )}
        {error && (
          <div className="p-3 bg-rose-950/70 border border-rose-800/80 rounded-xl text-rose-200 text-xs flex items-center justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-sm">⚠️</span>
              <span>[Socrates Offline / Error]: {error}</span>
            </div>
            <button
              type="button"
              onClick={clearError}
              className="text-stone-400 hover:text-stone-200 text-[11px] underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer Form with Multiline Textarea + Shift+Enter Support */}
      <form onSubmit={handleSend} className="p-3 border-t border-amber-900/30 bg-stone-950/90 space-y-2">
        {/* Transient Status Toast (Only pops up on connection status change) */}
        {showStatusToast && (
          <div
            className={`text-[11px] px-3 py-1.5 rounded-lg border flex items-center justify-between gap-2 font-medium animate-in fade-in slide-in-from-bottom-2 duration-200 ${
              isConnected
                ? 'text-emerald-300 bg-emerald-950/80 border-emerald-800/80'
                : 'text-rose-300 bg-rose-950/80 border-rose-800/80'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-rose-400 animate-ping'}`} />
              <span>{statusToastMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowStatusToast(false)}
              className="text-stone-400 hover:text-white text-xs px-1 cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            disabled={loading}
            placeholder={
              audienceMode === 'child'
                ? "Ask the Goodness Guide a question... (Enter to send)"
                : selectedNode
                ? `Ask Socrates about [${selectedNode.id}] ${selectedNode.title}...`
                : "Ask Socrates... (Enter to send, Shift+Enter for new line)"
            }
            className="flex-1 rounded-xl px-3 py-2 text-xs font-medium resize-none transition-all bg-stone-900 border border-amber-900/40 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className={`p-2.5 rounded-xl transition-all shadow-md mb-0.5 ${
              input.trim() && !loading
                ? 'bg-amber-600 hover:bg-amber-500 text-white cursor-pointer shadow-amber-950/50'
                : 'bg-stone-800 text-stone-500 opacity-50 cursor-not-allowed'
            }`}
            title="Send Message (Enter)"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </aside>
  );
};

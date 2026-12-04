import { useState, useCallback } from 'react';
import axios from 'axios';
import { CONFIG } from '../config';
import { useMoralityStore } from '../store/useMoralityStore';
import { extractReferencedNodeIds } from '../components/chat/SocraticMessageRenderer';
import { ChatInquiryCard } from '../store/types';

// Helper for direct Google Gemini Flash API call when local backend is offline
async function callGeminiDirectly(
  key: string,
  sysPrompt: string,
  promptText: string,
  pastMessages: any[]
): Promise<{ text: string; model: string }> {
  const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
  const contents = [];
  for (const m of pastMessages.slice(-6)) {
    if (m.text) {
      contents.push({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      });
    }
  }
  contents.push({
    role: 'user',
    parts: [{ text: promptText }]
  });

  const body = {
    contents,
    systemInstruction: {
      parts: [{
        text: sysPrompt || (
          "You are Socrates, an ethical dialectical guide and philosopher.\n" +
          "CONCISENESS DIRECTIVE (STRICT):\n" +
          "- Keep your total response punchy, precise, and strictly under 120 words.\n" +
          "- State the core ethical tension directly in 1-2 sentences.\n" +
          "- Cite 1-2 foundational axioms (e.g. [A1] Non-Harm, [A4] Agency) naturally without preaching.\n" +
          "- End with 1 sharp, clarifying Socratic question.\n" +
          "- No filler greetings, no lengthy monologues."
        )
      }]
    },
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 350
    }
  };

  let lastErr = null;
  for (const model of candidateModels) {
    try {
      const resp = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        body,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': key
          },
          timeout: 25000
        }
      );
      const outputText = resp.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (outputText) {
        return { text: outputText, model: `Google ${model} (Direct Client)` };
      }
    } catch (err: any) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Failed to connect to Google Gemini Flash API.');
}

export const getBrainBaseUrl = (): string => {
  // In local dev mode, use relative URL so Vite proxy forwards to port 8000 without CORS friction
  if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
    return '';
  }

  const savedSettings = localStorage.getItem('morality_agent_connection_settings_v1') || localStorage.getItem('ai_settings');
  let parsedSettings: any = null;
  if (savedSettings) {
    try {
      parsedSettings = JSON.parse(savedSettings);
    } catch {
      // Ignored: JSON parse error fallback
    }
  }

  if (parsedSettings?.localPortConfig?.url && parsedSettings.mode === 'local_port') {
    return parsedSettings.localPortConfig.url.replace(/\/$/, '');
  }
  if (parsedSettings?.remoteServerConfig?.url) {
    return parsedSettings.remoteServerConfig.url.replace(/\/$/, '');
  }

  return (CONFIG.BRAIN_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
};

export interface UseSocratesChatOptions {
  fallbackSessionId?: string;
  defaultExpert?: boolean;
}

export function useSocratesChat(options: UseSocratesChatOptions = {}) {
  const { fallbackSessionId = 'socrates-session', defaultExpert = true } = options;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeModelName, setActiveModelName] = useState<string>('Qwen 1.5B (Local / Auto-Tiered)');
  const [isConnected, setIsConnected] = useState<boolean>(true);

  const {
    sessionUUID,
    selectedNode,
    selectedNewsItem,
    stanceType,
    audienceMode,
    abTestPersona,
    userPoliticalIdentity,
    addChatMessage,
    setAiMatchedNodeIds,
    setHighlightRationale,
    geminiApiKey,
    chatMessages
  } = useMoralityStore();

  const clearError = useCallback(() => setError(null), []);

  const sendMessage = useCallback(
    async (text: string, customSystemPrompt?: string, inquiryCard?: ChatInquiryCard) => {
      const userMsgText = text.trim();
      if (!userMsgText) return;

      setError(null);
      setLoading(true);

      const userMsg = {
        id: Date.now().toString(),
        sender: 'user' as const,
        text: userMsgText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        inquiryCard
      };
      addChatMessage(userMsg);

      const isChild = audienceMode === 'child';

      const defaultAdultSysPrompt =
        selectedNewsItem
          ? stanceType === 'proud'
            ? 'YOU ARE A SOCRATIC DIALECTICAL GUIDE & ETHICAL FACILITATOR. The user celebrates this policy/development. YOUR METHOD:\n' +
              '1. ILLUSION OF EXPLANATORY DEPTH: Do not attack or lecture. Ask them to explain the step-by-step causal mechanism of how this policy functions in practice from execution to outcomes.\n' +
              '2. IN-GROUP MORAL REFRAMING: Frame unseen costs and trade-offs within THEIR own core values (e.g., if conservative/nationalist, appeal to Rajdharma, national defense integrity, and unburdening small traders/farmers; if liberal, appeal to ground administrative feasibility, rule of law, and working-class realities).\n' +
              '3. AXIOMATIC GROUNDING: Anchor counter-perspectives in foundational moral axioms (from A1-A6, D1-D8, E1-E12). Keep tone respectful, inquisitive, and under 130 words.'
            : stanceType === 'disagree'
            ? "YOU ARE A SOCRATIC DIALECTICAL GUIDE & ETHICAL FACILITATOR. The user dismisses or opposes this issue. YOUR METHOD:\n" +
              '1. ILLUSION OF EXPLANATORY DEPTH: Do not scold or shame. Ask them to describe the causal consequences on vulnerable stakeholders if this problem remains unaddressed.\n' +
              "2. IN-GROUP MORAL REFRAMING: Connect the issue's importance to THEIR own foundational moral principles (e.g., constitutional duty, family livelihood, national integrity, or basic human fairness).\n" +
              '3. AXIOMATIC GROUNDING: Anchor the inquiry in foundational moral axioms (from A1-A6, D1-D8, E1-E12). Keep tone respectful, inquisitive, and under 130 words.'
            : 'CRITICAL PERSUASION SOCRATIC DIRECTIVE FOR NEWS DISCUSSION:\n' +
              '1. ILLUSION OF EXPLANATORY DEPTH: Do not scold or shame. Ask them to describe the causal consequences on vulnerable stakeholders if this problem remains unaddressed.\n' +
              '2. IN-GROUP MORAL REFRAMING: Connect the issue importance to THEIR own foundational moral principles (e.g., constitutional duty, family livelihood, national integrity, or basic human fairness).\n' +
              '3. AXIOMATIC GROUNDING: Anchor the inquiry in foundational moral axioms (from A1-A6, D1-D8, E1-E12). Keep tone respectful, inquisitive, and under 130 words.'
          : undefined;

      const activeGeminiKey =
        geminiApiKey ||
        (typeof localStorage !== 'undefined' ? localStorage.getItem('gemini_api_key') : '') ||
        (import.meta as any).env?.VITE_GEMINI_API_KEY ||
        '';

      const payload = {
        prompt: userMsgText,
        session_id: sessionUUID || (isChild ? 'child-session' : fallbackSessionId),
        context_node: selectedNode ? selectedNode.id : undefined,
        use_expert: isChild ? false : defaultExpert,
        personality: isChild ? 'child_mentor' : (abTestPersona || 'devils_advocate_combative'),
        political_identity: isChild ? 'none' : (userPoliticalIdentity || 'apolitical'),
        target_news_id: isChild ? undefined : (selectedNewsItem?.id || undefined),
        stance_type: stanceType || undefined,
        gemini_api_key: activeGeminiKey || undefined,
        system_prompt: customSystemPrompt
          ? customSystemPrompt
          : isChild
          ? 'YOU ARE A KIND, WARM, AND GENTLE ETHICAL MENTOR FOR CHILDREN (AGES 8-12). Speak in simple, friendly, encouraging everyday English. Use relatable examples like sharing snacks, including lonely classmates, being gentle with animals, and listening to sad friends. Keep responses under 80 words and end with one cheerful, encouraging question.'
          : defaultAdultSysPrompt
      };

      try {
        const baseUrl = getBrainBaseUrl();
        const endpoint = baseUrl ? (baseUrl + '/api/chat') : '/api/chat';
        let botResponseText = '';
        let matchedNodeIds: string[] = [];

        try {
          const res = await axios.post(endpoint, payload, { timeout: 45000 });
          botResponseText = res.data?.reply || res.data?.response || res.data?.text;
          matchedNodeIds = res.data?.matched_node_ids || [];
          if (res.data?.model) {
            setActiveModelName(res.data.model);
          }
        } catch (backendErr: any) {
          // If backend fails or is offline, try direct Gemini Flash client fallback if key is available
          if (activeGeminiKey) {
            console.info('[SOCRATES CHAT] Local backend unavailable. Using direct Gemini Flash client fallback...');
            const directResult = await callGeminiDirectly(
              activeGeminiKey,
              payload.system_prompt || '',
              userMsgText,
              chatMessages
            );
            botResponseText = directResult.text;
            setActiveModelName(directResult.model);
          } else {
            throw backendErr;
          }
        }

        if (!botResponseText) {
          throw new Error('Empty response returned from Socratic reflection service.');
        }

        // Groundwork nodes linking
        const extractedNodes = extractReferencedNodeIds(botResponseText);
        const combinedGroundworkNodes = Array.from(new Set([
          ...matchedNodeIds,
          ...extractedNodes
        ]));

        if (combinedGroundworkNodes.length > 0) {
          setAiMatchedNodeIds(combinedGroundworkNodes);
          setHighlightRationale({
            title: 'Axiomatic Groundwork for Socrates Argument',
            icon: '🏛️',
            body: 'Socrates grounded this argument in nodes: ' + combinedGroundworkNodes.join(', '),
            nodeIds: combinedGroundworkNodes
          });
        }

        const botMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'bot' as const,
          text: botResponseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          matchedNodeIds: combinedGroundworkNodes
        };
        addChatMessage(botMsg);
        setIsConnected(true);
        return botMsg;
      } catch (err: any) {
        setIsConnected(false);
        const errDetails =
          err.response?.data?.error ||
          err.response?.data?.detail ||
          err.message ||
          'Connection timeout or agent offline';
        setError(errDetails);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [
      fallbackSessionId,
      defaultExpert,
      audienceMode,
      selectedNewsItem,
      sessionUUID,
      selectedNode,
      abTestPersona,
      userPoliticalIdentity,
      stanceType,
      geminiApiKey,
      chatMessages,
      addChatMessage,
      setAiMatchedNodeIds,
      setHighlightRationale
    ]
  );

  return {
    sendMessage,
    loading,
    error,
    clearError,
    activeModelName,
    setActiveModelName,
    isConnected,
    setIsConnected
  };
}

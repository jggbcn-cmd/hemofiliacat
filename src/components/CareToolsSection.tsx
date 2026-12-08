import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
} from 'lucide-react';
import { TOOLS_TRANSLATIONS } from '../i18n/toolsTranslations';
import {
  AllowedChatModel,
  ChatRolePreset,
  ChatTurn,
  GroundedPlace,
  LocaleCode,
  SUPPORTED_LOCALES,
} from '../types/cms';

export type CareToolTab = 'chat' | 'maps' | 'live';

interface Props {
  locale: LocaleCode;
  requestedTab?: CareToolTab | null;
  requestedMapsQuery?: { query: string; nonce: number } | null;
}

function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const clamped = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function pcm16Base64ToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(new ArrayBuffer(sampleCount * 4));
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

export const CareToolsSection: React.FC<Props> = ({
  locale,
  requestedTab,
  requestedMapsQuery,
}) => {
  const t = TOOLS_TRANSLATIONS[locale];
  const [activeTab, setActiveTab] = useState<CareToolTab>('chat');

  // --- Multi-turn Chat state ---
  const [rolePreset, setRolePreset] = useState<ChatRolePreset>('clinical_guide');
  const [chatModel, setChatModel] = useState<AllowedChatModel>('gemini-4-hydrogen');
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: t.chat.welcomeMessage,
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ id: 'welcome', role: 'assistant', text: TOOLS_TRANSLATIONS[locale].chat.welcomeMessage }];
      }
      return prev;
    });
  }, [locale]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, chatBusy]);

  const sendChatMessage = async (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || chatBusy) return;

    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextMessages = [...messages, userTurn];
    setMessages(nextMessages);
    if (!textOverride) setChatInput('');
    setChatError(null);
    setChatBusy(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: historyPayload,
          locale,
          rolePreset,
          model: chatModel,
        }),
      });

      const data = (await resp.json()) as {
        reply?: string;
        model?: AllowedChatModel;
        error?: string;
      };

      if (!resp.ok || !data.reply) {
        throw new Error(data.error || 'Failed to get response.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
          model: data.model || chatModel,
        },
      ]);
    } catch (err: unknown) {
      setChatError(err instanceof Error ? err.message : 'Error sending message.');
    } finally {
      setChatBusy(false);
    }
  };

  // --- Google Maps Grounding state ---
  const [mapsQuery, setMapsQuery] = useState('');
  const [mapsBusy, setMapsBusy] = useState(false);
  const [mapsError, setMapsError] = useState<string | null>(null);
  const [mapsText, setMapsText] = useState('');
  const [mapsPlaces, setMapsPlaces] = useState<GroundedPlace[]>([]);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'active' | 'denied'>('idle');

  const requestGeolocation = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('denied');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setGeoStatus('active');
      },
      () => {
        setGeoStatus('denied');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const runMapsSearch = async (queryOverride?: string) => {
    const q = (queryOverride ?? mapsQuery).trim();
    if (q.length < 2) return;
    if (queryOverride) setMapsQuery(queryOverride);
    setMapsBusy(true);
    setMapsError(null);

    try {
      const resp = await fetch('/api/maps/grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          locale,
          latLng: coords || undefined,
        }),
      });
      const data = (await resp.json()) as {
        text?: string;
        places?: GroundedPlace[];
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(data.error || 'Maps Grounding query failed.');
      }
      setMapsText(data.text || '');
      setMapsPlaces(Array.isArray(data.places) ? data.places : []);
    } catch (err: unknown) {
      setMapsError(err instanceof Error ? err.message : 'Maps Grounding failed.');
    } finally {
      setMapsBusy(false);
    }
  };

  useEffect(() => {
    if (requestedTab) {
      setActiveTab(requestedTab);
    }
  }, [requestedTab]);

  useEffect(() => {
    if (requestedMapsQuery && requestedMapsQuery.query) {
      setActiveTab('maps');
      void runMapsSearch(requestedMapsQuery.query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedMapsQuery?.nonce]);

  // --- Live Speech-to-Speech Translation state ---
  const [liveTargetLang, setLiveTargetLang] = useState<LocaleCode>(
    locale === 'ca' ? 'es' : 'ca'
  );
  const [liveStatus, setLiveStatus] = useState<'idle' | 'connecting' | 'listening'>('idle');
  const [liveError, setLiveError] = useState<string | null>(null);
  const [inputTranscripts, setInputTranscripts] = useState<string[]>([]);
  const [outputTranscripts, setOutputTranscripts] = useState<string[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const stopLiveSession = () => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      void inputCtxRef.current.close().catch(() => undefined);
      inputCtxRef.current = null;
    }
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // ignore already stopped
      }
    }
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;

    if (outputCtxRef.current) {
      void outputCtxRef.current.close().catch(() => undefined);
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore close
      }
      wsRef.current = null;
    }
    setLiveStatus('idle');
  };

  useEffect(() => {
    return () => {
      stopLiveSession();
    };
  }, []);

  const playPcmChunk = (ctx: AudioContext, base64Audio: string) => {
    const float32 = pcm16Base64ToFloat32(base64Audio);
    if (float32.length === 0) return;
    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.copyToChannel(float32, 0);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;

    activeSourcesRef.current.add(source);
    source.onended = () => {
      activeSourcesRef.current.delete(source);
    };
  };

  const startLiveSession = async () => {
    if (liveStatus !== 'idle') return;
    setLiveError(null);
    setLiveStatus('connecting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      streamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      await inputCtx.resume();
      await outputCtx.resume();
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = 0;

      const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(
        `${wsProto}//${window.location.host}/ws/live-translate?targetLang=${encodeURIComponent(
          liveTargetLang
        )}`
      );
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
          };

          if (msg.error) {
            setLiveError(msg.error);
            stopLiveSession();
            return;
          }
          if (msg.ready) {
            setLiveStatus('listening');
          }
          if (msg.inputTranscript) {
            setInputTranscripts((prev) => [...prev.slice(-14), msg.inputTranscript!]);
          }
          if (msg.outputTranscript) {
            setOutputTranscripts((prev) => [...prev.slice(-14), msg.outputTranscript!]);
          }
          if (msg.interrupted) {
            for (const src of activeSourcesRef.current) {
              try {
                src.stop();
              } catch {
                // ignore
              }
            }
            activeSourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
          if (msg.audio && outputCtxRef.current) {
            playPcmChunk(outputCtxRef.current, msg.audio);
          }
        } catch {
          // ignore unparseable frames
        }
      };

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (audioEvent) => {
          if (wsRef.current?.readyState !== WebSocket.OPEN) return;
          const pcmBase64 = float32ToPcm16Base64(
            audioEvent.inputBuffer.getChannelData(0)
          );
          wsRef.current.send(JSON.stringify({ audio: pcmBase64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      };

      ws.onerror = () => {
        setLiveError(t.live.micError);
        stopLiveSession();
      };

      ws.onclose = () => {
        if (wsRef.current) {
          stopLiveSession();
        }
      };
    } catch (err: unknown) {
      setLiveError(err instanceof Error ? err.message : t.live.micError);
      stopLiveSession();
    }
  };

  return (
    <section className="py-10 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-teal-700">
              {t.sectionKicker}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {t.sectionTitle}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.sectionSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.sectionKicker}
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chat'}
              onClick={() => setActiveTab('chat')}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'chat'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.tabs.chat}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'maps'}
              onClick={() => setActiveTab('maps')}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'maps'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.tabs.maps}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'live'}
              onClick={() => setActiveTab('live')}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'live'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.tabs.live}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Multi-Turn Chatbot */}
        {activeTab === 'chat' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {t.chat.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {t.chat.subtitle}
                </p>
              </div>

              <div>
                <label
                  htmlFor="chat-role"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  {t.chat.roleLabel}
                </label>
                <select
                  id="chat-role"
                  value={rolePreset}
                  onChange={(e) => setRolePreset(e.target.value as ChatRolePreset)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                >
                  {(['clinical_guide', 'carrier_counselor', 'xuec_navigator'] as ChatRolePreset[]).map(
                    (roleKey) => (
                      <option key={roleKey} value={roleKey}>
                        {t.chat.roles[roleKey]}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="chat-model"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  {t.chat.modelLabel}
                </label>
                <select
                  id="chat-model"
                  value={chatModel}
                  onChange={(e) => setChatModel(e.target.value as AllowedChatModel)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
                >
                  {(['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as AllowedChatModel[]).map(
                    (m) => (
                      <option key={m} value={m}>
                        {t.chat.models[m]}
                      </option>
                    )
                  )}
                </select>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-200 pt-4">
                {t.chat.disclaimer}
              </p>

              <button
                type="button"
                onClick={() => {
                  setMessages([
                    { id: 'welcome', role: 'assistant', text: t.chat.welcomeMessage },
                  ]);
                  setChatError(null);
                }}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.chat.clear}</span>
              </button>
            </div>

            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shadow-sm">
              <div
                ref={chatScrollRef}
                className="h-[360px] sm:h-[410px] overflow-y-auto p-5 space-y-4 bg-slate-50/60"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-teal-700 text-white'
                          : 'bg-white border border-slate-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {chatBusy && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-600">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
                      <span>{t.chat.sending}</span>
                    </div>
                  </div>
                )}
              </div>

              {messages.length <= 1 && (
                <div className="px-5 py-3 bg-slate-50/60 flex flex-wrap gap-2">
                  {t.chat.quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendChatMessage(prompt)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-teal-700 hover:text-teal-800 text-left transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {chatError && (
                <div
                  role="alert"
                  className="mx-5 mb-3 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
                >
                  {chatError}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendChatMessage();
                }}
                className="p-4 bg-white border-t border-slate-200 flex gap-3 items-center"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.chat.placeholder}
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                />
                <button
                  type="submit"
                  disabled={chatBusy || !chatInput.trim()}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 disabled:opacity-50 shrink-0 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.chat.send}</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: Google Maps Grounding Reference Locator */}
        {activeTab === 'maps' && (
          <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {t.maps.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{t.maps.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={requestGeolocation}
                className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold shrink-0 self-start transition-colors ${
                  geoStatus === 'active'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>
                  {geoStatus === 'active'
                    ? t.maps.locationActive
                    : geoStatus === 'denied'
                      ? t.maps.locationDenied
                      : t.maps.useLocation}
                </span>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runMapsSearch();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                value={mapsQuery}
                onChange={(e) => setMapsQuery(e.target.value)}
                placeholder={t.maps.searchPlaceholder}
                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
              />
              <button
                type="submit"
                disabled={mapsBusy || mapsQuery.trim().length < 2}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 disabled:opacity-50 shrink-0 transition-colors"
              >
                {mapsBusy ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{mapsBusy ? t.maps.searching : t.maps.searchButton}</span>
              </button>
            </form>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-2">
                {t.maps.presetsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.maps.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => void runMapsSearch(preset.query)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:border-teal-700 hover:bg-teal-50/50 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {mapsError && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
              >
                {mapsError}
              </div>
            )}

            {(mapsText || mapsPlaces.length > 0) && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-slate-200">
                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5">
                  <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {mapsText}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    {t.maps.linksHeading}
                  </h3>
                  {mapsPlaces.length === 0 ? (
                    <p className="text-xs text-slate-500">{t.maps.noLinks}</p>
                  ) : (
                    mapsPlaces.map((place) => (
                      <a
                        key={place.uri}
                        href={place.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-white border border-slate-200 rounded-xl p-4 hover:border-teal-700 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display text-base font-bold text-slate-900">
                            {place.title}
                          </span>
                          <ExternalLink className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                        </div>
                        {place.reviewSnippets.length > 0 && (
                          <p className="mt-2 text-xs text-slate-600 line-clamp-3">
                            {place.reviewSnippets[0]}
                          </p>
                        )}
                      </a>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Real-Time Speech-to-Speech Live Interpreter */}
        {activeTab === 'live' && (
          <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {t.live.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 max-w-2xl">{t.live.subtitle}</p>
                <p className="mt-1 font-mono text-xs text-slate-500">{t.live.micHint}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label htmlFor="live-target-lang" className="sr-only">
                    {t.live.targetLangLabel}
                  </label>
                  <select
                    id="live-target-lang"
                    disabled={liveStatus !== 'idle'}
                    value={liveTargetLang}
                    onChange={(e) => setLiveTargetLang(e.target.value as LocaleCode)}
                    className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 disabled:opacity-60"
                  >
                    {SUPPORTED_LOCALES.map((loc) => (
                      <option key={loc.code} value={loc.code}>
                        {loc.label} · {loc.nativeName}
                      </option>
                    ))}
                  </select>
                </div>

                {liveStatus === 'idle' ? (
                  <button
                    type="button"
                    onClick={() => void startLiveSession()}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors"
                  >
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>{t.live.startButton}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopLiveSession}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                  >
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                    <span>{t.live.stopButton}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-800">
                {liveStatus === 'connecting'
                  ? t.live.connecting
                  : liveStatus === 'listening'
                    ? t.live.listening
                    : t.live.idle}
              </span>
              {(inputTranscripts.length > 0 || outputTranscripts.length > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    setInputTranscripts([]);
                    setOutputTranscripts([]);
                  }}
                  className="text-teal-700 font-semibold hover:underline"
                >
                  {t.live.clearButton}
                </button>
              )}
            </div>

            {liveError && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
              >
                {liveError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 min-h-[160px]">
                <h3 className="text-xs font-semibold text-slate-500 pb-2 border-b border-slate-200">
                  {t.live.inputHeading}
                </h3>
                <p className="mt-3 text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                  {inputTranscripts.join(' ') || '—'}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 min-h-[160px]">
                <h3 className="text-xs font-semibold text-teal-700 pb-2 border-b border-slate-200">
                  {t.live.outputHeading}
                </h3>
                <p className="mt-3 text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                  {outputTranscripts.join(' ') || '—'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

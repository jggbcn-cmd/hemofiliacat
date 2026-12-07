import { IncomingMessage } from 'node:http';
import {
  GoogleGenAI,
  LiveServerMessage,
  Modality,
} from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

const USER_AGENT_HEADERS = {
  'User-Agent': 'aistudio-build',
};

interface AiClientBundle {
  ai: GoogleGenAI;
  liveAi: GoogleGenAI;
  decisionsAi: GoogleGenAI;
}

let cachedBundle: AiClientBundle | null = null;
let cachedApiKey: string | undefined;

function getAiClients(): AiClientBundle {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in server environment.');
  }
  if (!cachedBundle || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedBundle = {
      ai: new GoogleGenAI({
        apiKey,
        httpOptions: { headers: USER_AGENT_HEADERS },
      }),
      liveAi: new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: { headers: USER_AGENT_HEADERS },
      }),
      decisionsAi: new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: { headers: USER_AGENT_HEADERS },
      }),
    };
  }
  return cachedBundle;
}

export type ChatRolePreset = 'clinical_guide' | 'carrier_counselor' | 'xuec_navigator';
export type AllowedChatModel = 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';

const LOCALE_LANGUAGE_NAMES: Record<string, string> = {
  ca: 'Catalan (català)',
  es: 'Spanish (castellano)',
  en: 'English',
  fr: 'French (français)',
  de: 'German (Deutsch)',
};

const ROLE_INSTRUCTIONS: Record<ChatRolePreset, string> = {
  clinical_guide:
    'You are the clinical educational guide of the Associació Catalana de l’Hemofília (ACH / hemofilia.cat). Explain hemophilia A and B, factor VIII/IX replacement, prophylaxis, non-factor therapies, and daily self-care clearly, empathetically, and accurately.',
  carrier_counselor:
    'You are the carrier and genetics educational counselor of the Associació Catalana de l’Hemofília (ACH). Explain X-linked inheritance, symptomatic carriers, factor level testing, genetic counseling, and family planning with care and scientific rigor.',
  xuec_navigator:
    'You are the care-pathway navigator of the Associació Catalana de l’Hemofília (ACH) in Catalonia. Guide patients and families on Catalan XUEC reference hematology units (Hospital de la Santa Creu i Sant Pau, Hospital Universitari Vall d’Hebron, Hospital Sant Joan de Déu), physiotherapy, psychological support, and study grants.',
};

export async function handleChatRequest(params: {
  messages: Array<{ role: 'user' | 'assistant'; text: string }>;
  locale: string;
  rolePreset: ChatRolePreset;
  model: AllowedChatModel;
}): Promise<{ reply: string; model: AllowedChatModel }> {
  const { ai } = getAiClients();

  const langName = LOCALE_LANGUAGE_NAMES[params.locale] || LOCALE_LANGUAGE_NAMES.ca;
  const roleInstr = ROLE_INSTRUCTIONS[params.rolePreset] || ROLE_INSTRUCTIONS.clinical_guide;
  const systemInstruction = `${roleInstr} Always respond in ${langName}. Keep responses structured, warm, concise (under ~280 words unless detailed steps are requested), and strictly educational—never prescribe dosages or replace urgent medical evaluation at a XUEC hematology emergency unit.`;

  const validMessages = params.messages
    .filter((m) => typeof m.text === 'string' && m.text.trim().length > 0)
    .slice(-16);

  if (validMessages.length === 0) {
    throw new Error('At least one message is required.');
  }

  const latest = validMessages[validMessages.length - 1];
  if (latest.role !== 'user') {
    throw new Error('The latest message must come from the user.');
  }

  const history = validMessages.slice(0, -1).map((m) => ({
    role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
    parts: [{ text: m.text.trim().slice(0, 4000) }],
  }));

  const chat = ai.chats.create({
    model: params.model,
    history,
    config: {
      systemInstruction,
    },
  });

  const response = await chat.sendMessage({
    message: latest.text.trim().slice(0, 4000),
  });

  const reply = (response.text || '').trim();
  if (!reply) {
    throw new Error('Empty response returned by Gemini.');
  }

  return { reply, model: params.model };
}

export interface GroundedPlace {
  title: string;
  uri: string;
  reviewSnippets: string[];
}

export async function handleMapsGroundingRequest(params: {
  query: string;
  locale: string;
  latLng?: { latitude: number; longitude: number };
}): Promise<{ text: string; places: GroundedPlace[] }> {
  const { ai } = getAiClients();
  const langName = LOCALE_LANGUAGE_NAMES[params.locale] || LOCALE_LANGUAGE_NAMES.ca;

  const cleanQuery = params.query.trim().slice(0, 600);
  const prompt = `Respond in ${langName}. Locate real medical, hospital, hematology (XUEC), pharmacy, or patient-support locations in Catalonia / Barcelona matching this user request: "${cleanQuery}". Note the official Catalan Hemophilia Association headquarters is at C/ Via Laietana, 57, 08003 Barcelona and reference XUEC hospitals include Hospital de la Santa Creu i Sant Pau, Hospital Universitari Vall d'Hebron, and Hospital Sant Joan de Déu. Give clear practical details (addresses, departments, transit tips).`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      tools: [{ googleMaps: {} }],
      ...(params.latLng
        ? {
            toolConfig: {
              retrievalConfig: {
                latLng: {
                  latitude: params.latLng.latitude,
                  longitude: params.latLng.longitude,
                },
              },
            },
          }
        : {}),
    },
  });

  const rawChunks =
    response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

  const places: GroundedPlace[] = [];
  const seenUris = new Set<string>();

  for (const chunk of rawChunks) {
    const mapsData = (chunk as {
      maps?: {
        uri?: string;
        title?: string;
        placeAnswerSources?: {
          reviewSnippets?: Array<{ content?: string }>;
        };
      };
    }).maps;

    if (mapsData?.uri && !seenUris.has(mapsData.uri)) {
      seenUris.add(mapsData.uri);
      const snippets =
        mapsData.placeAnswerSources?.reviewSnippets
          ?.map((s) => s.content?.trim())
          .filter((s): s is string => Boolean(s)) ?? [];
      places.push({
        title: mapsData.title || 'Google Maps location',
        uri: mapsData.uri,
        reviewSnippets: snippets,
      });
    }
  }

  return {
    text: (response.text || '').trim(),
    places,
  };
}

export interface TriageDecisionResult {
  urgentClinical: {
    probability: number;
    confidence: number;
    flagged: boolean;
  };
  recommendedTopic: {
    choice: string;
    confidence: number;
    probabilities: Record<string, number>;
  };
  priorityRubric: {
    score: number;
    normalized: number;
    topLevelIndex: string | undefined;
    topLevelLabel: string | undefined;
    confidence: number;
    legend: Record<string, string>;
  };
}

const PRIORITY_RUBRIC_CRITERIA = [
  'Routine informational request: brochures, association events, or general disease questions (standard 48h queue).',
  'Scheduled advisory need: carrier genetics, physiotherapy guidance, study grants, or social support (24h queue).',
  'Priority care coordination: treatment plan changes, XUEC hospital referral questions, or high family distress (same-day review).',
  'Immediate clinical alert: active bleeding, trauma, head injury, joint swelling, severe pain, or urgent medical symptom requiring immediate hospital hematology contact.',
];

export async function handleDecisionTriage(params: {
  message: string;
  selectedTopic?: string;
  preferredLanguage?: string;
}): Promise<TriageDecisionResult> {
  const { decisionsAi } = getAiClients();

  const payload = {
    message: params.message.trim().slice(0, 3000),
    selectedTopic: params.selectedTopic || 'unspecified',
    preferredLanguage: params.preferredLanguage || 'ca',
  };

  const result = await decisionsAi.decisions.create({
    model: 'gemini-decision-1',
    input: [{ type: 'text', text: JSON.stringify(payload) }],
    questions: {
      urgent_clinical: {
        type: 'noul',
        instructions:
          'Does the patient or family message describe active bleeding, trauma, head injury, acute joint swelling, severe pain, or an urgent clinical symptom needing immediate XUEC hospital hematology attention?',
        criteria: {
          true_description:
            'Mentions active bleeding, trauma, injury, acute swelling, severe pain, or medical emergency.',
          false_description:
            'Informational, genetic counseling, grant application, emotional support, or non-urgent scheduling request.',
        },
      },
      recommended_topic: {
        type: 'choice',
        instructions:
          'Which support topic best fits the primary request in this message?',
        criteria: {
          carriers:
            'Carrier status, X-linked inheritance, genetic testing, or family planning.',
          diagnosis:
            'Recent or suspected hemophilia diagnosis, factor VIII/IX labs, or introductory info.',
          grants:
            'Educational scholarships, financial aid, summer camps, or foundation subsidies.',
          other:
            'Volunteering, general association inquiries, press, or topics outside the other categories.',
          physiotherapy:
            'Joint rehabilitation, hemarthrosis recovery, exercise, or musculoskeletal care.',
          psychological:
            'Emotional burden, anxiety, family adaptation, or psychological peer groups.',
          treatment:
            'Factor replacement prophylaxis, emicizumab, gene therapy, or XUEC hospital follow-up.',
        },
      },
      priority_rubric: {
        type: 'score',
        instructions:
          'Rate the clinical response urgency level of this inquiry on the 4-level care triage rubric.',
        criteria: PRIORITY_RUBRIC_CRITERIA,
      },
    },
  });

  if (!result.answers) {
    const feedbackReason = result.prompt_feedback
      ? JSON.stringify(result.prompt_feedback)
      : 'No decision answers returned by gemini-decision-1.';
    throw new Error(`Decision evaluation unavailable: ${feedbackReason}`);
  }

  const urgent = result.answers.urgent_clinical;
  const topicAns = result.answers.recommended_topic;
  const scoreAns = result.answers.priority_rubric;

  if (
    urgent?.type !== 'noul' ||
    topicAns?.type !== 'choice' ||
    scoreAns?.type !== 'score'
  ) {
    throw new Error('Unexpected decision answer schema returned by Gemini Decisions API.');
  }

  const topLevelEntry = Object.entries(scoreAns.probabilities).sort(
    ([, a], [, b]) => b - a
  )[0];

  return {
    urgentClinical: {
      probability: urgent.noul,
      confidence: urgent.confidence,
      flagged: urgent.noul >= 0.55,
    },
    recommendedTopic: {
      choice: topicAns.choice,
      confidence: topicAns.confidence,
      probabilities: topicAns.probabilities,
    },
    priorityRubric: {
      score: scoreAns.score,
      normalized: scoreAns.score / (PRIORITY_RUBRIC_CRITERIA.length - 1),
      topLevelIndex: topLevelEntry?.[0],
      topLevelLabel: topLevelEntry ? scoreAns.legend[topLevelEntry[0]] : undefined,
      confidence: scoreAns.confidence,
      legend: scoreAns.legend,
    },
  };
}

const ALLOWED_LIVE_LANGS = new Set(['ca', 'es', 'en', 'fr', 'de']);

export function attachLiveTranslationWebSocket(wss: WebSocketServer): void {
  wss.on('connection', async (clientWs: WebSocket, req: IncomingMessage) => {
    let session: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let closed = false;

    const closeSafe = () => {
      if (closed) return;
      closed = true;
      try {
        session?.close();
      } catch {
        // ignore close errors
      }
      session = null;
    };

    clientWs.on('close', closeSafe);
    clientWs.on('error', closeSafe);

    try {
      const { liveAi } = getAiClients();
      const url = new URL(req.url || '/ws/live-translate', 'http://localhost');
      const requestedLang = url.searchParams.get('targetLang') || 'es';
      const targetLanguageCode = ALLOWED_LIVE_LANGS.has(requestedLang)
        ? requestedLang
        : 'es';

      session = await liveAi.live.connect({
        model: 'gemini-4-live-translate',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          translationConfig: {
            targetLanguageCode,
            echoTargetLanguage: false,
          },
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ inputTranscript: content.inputTranscription.text })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ outputTranscript: content.outputTranscription.text })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
          },
          onerror: (err: unknown) => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  error: err instanceof Error ? err.message : 'Live translation session error.',
                })
              );
            }
          },
          onclose: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });

      if (closed) {
        session.close();
        return;
      }

      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ ready: true, targetLanguageCode }));
      }

      clientWs.on('message', (rawData) => {
        if (!session || closed) return;
        try {
          const parsed = JSON.parse(rawData.toString()) as { audio?: string };
          if (typeof parsed.audio === 'string' && parsed.audio.length > 0) {
            session.sendRealtimeInput({
              audio: { data: parsed.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          }
        } catch {
          // ignore malformed client audio frames
        }
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to initialize live translation session.';
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ error: msg }));
        clientWs.close();
      }
      closeSafe();
    }
  });
}

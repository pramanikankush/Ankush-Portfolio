import { GoogleGenAI } from '@google/genai';
import { SYSTEM_INSTRUCTION } from './portfolioPrompt';

function isChatMessage(value: unknown): value is { role: 'user' | 'model'; text: string } {
  if (!value || typeof value !== 'object') return false;
  const { role, text } = value as Record<string, unknown>;
  return (role === 'user' || role === 'model') && typeof text === 'string' && text.length <= 4_000;
}

export async function portfolioChat(body: unknown, apiKey: string | undefined) {
  const payload = body as { message?: unknown; history?: unknown } | null;
  if (!payload || typeof payload.message !== 'string' || !payload.message.trim() || payload.message.length > 2_000 ||
      !Array.isArray(payload.history) || payload.history.length > 8 || !payload.history.every(isChatMessage)) {
    return { status: 400, data: { error: 'Invalid chat request.' } };
  }
  if (!apiKey) return { status: 503, data: { error: 'Live chat is unavailable.' } };

  try {
    const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: 15_000 } });
    const firstUser = payload.history.findIndex(({ role }) => role === 'user');
    const history = firstUser < 0 ? [] : payload.history.slice(firstUser);
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: { systemInstruction: SYSTEM_INSTRUCTION, maxOutputTokens: 1_024 },
      contents: [...history, { role: 'user', text: payload.message }].map(({ role, text }) => ({ role, parts: [{ text }] })),
    });
    return { status: 200, data: { text: result.text || 'No answer was generated. Try asking a more specific question.' } };
  } catch {
    return { status: 502, data: { error: 'Live chat is unavailable.' } };
  }
}

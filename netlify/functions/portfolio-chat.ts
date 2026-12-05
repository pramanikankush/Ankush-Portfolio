import { portfolioChat } from '../../server/portfolioChat';

export async function handler(event: { httpMethod: string; body: string | null }) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { ...headers, Allow: 'POST' }, body: '{"error":"Use POST for chat requests."}' };
  }
  if ((event.body?.length ?? 0) > 65_536) {
    return { statusCode: 413, headers, body: '{"error":"Chat request is too large."}' };
  }
  try {
    const result = await portfolioChat(JSON.parse(event.body ?? ''), process.env.GEMINI_API_KEY);
    return { statusCode: result.status, headers, body: JSON.stringify(result.data) };
  } catch {
    return { statusCode: 400, headers, body: '{"error":"Invalid chat request."}' };
  }
}

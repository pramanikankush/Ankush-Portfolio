import type { IncomingMessage, ServerResponse } from 'node:http';
import { portfolioChat } from './portfolioChat';

export async function nodePortfolioChat(
  request: IncomingMessage & { body?: unknown },
  response: ServerResponse,
  apiKey: string | undefined,
) {
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.statusCode = 405;
    response.end(JSON.stringify({ error: 'Use POST for chat requests.' }));
    return;
  }

  try {
    let body = request.body;
    if (body === undefined) {
      let raw = '';
      for await (const chunk of request) {
        raw += chunk;
        if (raw.length > 65_536) {
          response.statusCode = 413;
          response.end(JSON.stringify({ error: 'Chat request is too large.' }));
          return;
        }
      }
      body = JSON.parse(raw);
    }
    const result = await portfolioChat(body, apiKey);
    response.statusCode = result.status;
    response.end(JSON.stringify(result.data));
  } catch {
    response.statusCode = 400;
    response.end(JSON.stringify({ error: 'Invalid chat request.' }));
  }
}

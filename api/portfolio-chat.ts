import type { IncomingMessage, ServerResponse } from 'node:http';
import { nodePortfolioChat } from '../server/nodePortfolioChat';

export default function handler(request: IncomingMessage, response: ServerResponse) {
  return nodePortfolioChat(request, response, process.env.GEMINI_API_KEY);
}

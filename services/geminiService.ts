import type { ChatMessage } from '../types';
import { experienceSummary, jarvis, profile, resumeUrl } from '../profile';

// Persistent Response Cache in LocalStorage
class ResponseCache {
  private cache = new Map<string, { response: string; timestamp: number }>();
  private maxSize = 100;
  private maxAge = 24 * 60 * 60 * 1000; // 24 hours persistence

  constructor() {
    this.loadFromLocalStorage();
  }

  private loadFromLocalStorage(): void {
    try {
      const data = typeof window !== 'undefined' ? localStorage.getItem('gemini_chat_cache_profile_v2') : null;
      if (data) {
        const parsed = JSON.parse(data);
        this.cache = new Map(Object.entries(parsed));
      }
    } catch (e) {
      console.error("Error loading cache from localStorage:", e);
    }
  }

  private saveToLocalStorage(): void {
    try {
      if (typeof window !== 'undefined') {
        const obj = Object.fromEntries(this.cache.entries());
        localStorage.setItem('gemini_chat_cache_profile_v2', JSON.stringify(obj));
      }
    } catch (e) {
      console.error("Error saving cache to localStorage:", e);
    }
  }

  get(key: string): string | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if expired
    if (Date.now() - entry.timestamp > this.maxAge) {
      this.cache.delete(key);
      this.saveToLocalStorage();
      return null;
    }

    return entry.response;
  }

  set(key: string, response: string): void {
    // Implement LRU by deleting oldest if at capacity
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }

    this.cache.set(key, { response, timestamp: Date.now() });
    this.saveToLocalStorage();
  }

  clear(): void {
    this.cache.clear();
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('gemini_chat_cache_profile_v2');
      }
    } catch (e) {}
  }
}

// Client-side Rate Limiter to prevent API exhaustion
class RateLimiter {
  private requests: number[] = [];
  private maxRequests = 5; // 5 requests
  private windowMs = 60 * 1000; // per 1 minute window

  checkLimit(): boolean {
    const now = Date.now();
    // Keep only timestamps within window
    this.requests = this.requests.filter(timestamp => now - timestamp < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      return false; // Rate limited
    }

    this.requests.push(now);
    return true;
  }

  getSecondsToWait(): number {
    if (this.requests.length === 0) return 0;
    const oldest = this.requests[0];
    const elapsed = Date.now() - oldest;
    return Math.max(1, Math.ceil((this.windowMs - elapsed) / 1000));
  }
}

// Static Responses to bypass API calls for simple greetings and common queries
const getStaticResponse = (message: string): string | null => {
  const clean = message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  if (/\b(?:resume|cv)\b/i.test(clean) && !/\b(?:ats|screening|platform)\b/.test(clean)) {
    return `[Download Ankush’s résumé](${resumeUrl})`;
  }

  if (/\b(?:experience|work history|worked|employers|current roles?|search precise|ginclair|capgemini)\b/.test(clean)) {
    return experienceSummary;
  }

  if (/\bjarvis\b/.test(clean)) {
    return `**${jarvis.title}** — ${jarvis.description}\n[Live demo](${jarvis.demoLink}) | [Repository](${jarvis.repoLink})`;
  }
  
  // Greetings bypass
  const greetings = ['hi', 'hello', 'hey', 'yo', 'greetings', 'hola', 'hi protocol', 'hello protocol', 'hi there', 'hello there', 'hey there'];
  if (greetings.includes(clean)) {
    return "**Identity verified. Protocol v2.5 initialized.**\n\nHello! I am Ankush's digital twin. How can I assist you with his skills, projects, or experience today?";
  }

  // Name / Identity bypass
  if (clean === 'who are you' || clean === 'what is your name' || clean.includes('your name') || clean.includes('who you are')) {
    return "I am **Protocol**, the AI Digital Twin of Ankush Pramanik. I am powered by Gemini 2.5 Flash and have comprehensive knowledge of Ankush's agentic AI projects, engineering skills, and experience.";
  }

  // Contact / Socials bypass
  if (clean === 'contact' || clean.includes('how to contact') || clean.includes('email') || clean.includes('socials') || clean === 'contact ankush' || clean.includes('contact info')) {
    return "You can initialize contact with Ankush Pramanik through the following nodes:\n\n" +
      "• 📧 **Email**: [ankushpramanik@gmail.com](mailto:ankushpramanik@gmail.com)\n" +
      "• 💼 **LinkedIn**: [ankush-pramanik](https://www.linkedin.com/in/ankush-pramanik-853565259/)\n" +
      "• 🐙 **GitHub**: [pramanikankush](https://github.com/pramanikankush)\n" +
      "• 📸 **Instagram**: [@_.ankusshhhh._](https://www.instagram.com/_.ankusshhhh._/)";
  }

  // All Projects bypass
  if (clean === 'show all projects' || clean === 'projects' || clean === 'show projects' || clean.includes('what projects') || clean.includes('your projects') || clean.includes('tell me about your projects')) {
    return `Here are the selected projects Ankush has built:\n\n**Jarvis** — An agentic AI workspace with hybrid retrieval and memory.\n[Live demo](${jarvis.demoLink}) | [Repository](${jarvis.repoLink})\n\n` +
      "1. **Text-to-SQL Enterprise**\n" +
      "   Natural language to SQL analytics platform with schema understanding.\n" +
      "   • [Live Demo](https://text-to-sql-enterprise-rag-u44ae2is6ppvvu77kxn5qh.streamlit.app) | [GitHub](https://github.com/pramanikankush/Text-To-Sql-Enterprise-RAG)\n\n" +
      "2. **BioMed RAG**\n" +
      "   Medical RAG SaaS platform with hybrid search & diagnostics.\n" +
      "   • [Live Demo](https://biomed-rag-1.onrender.com) | [GitHub](https://github.com/pramanikankush/BioMed-RAG)\n\n" +
      "3. **AI Resume ATS Platform**\n" +
      "   Semantic candidate screening ATS platform.\n" +
      "   • [Live Demo](https://ai-resume-ats-ho41.onrender.com/) | [GitHub](https://github.com/pramanikankush/AI-Resume-ATS)\n\n" +
      "4. **Code Explainer Enterprise**\n" +
      "   Deep code understanding and JUnit test generation platform.\n" +
      "   • [Live Demo](https://ai-code-explainer-frontend.onrender.com) | [GitHub](https://github.com/pramanikankush/AI-Code-Explainer-)\n\n" +
      "5. **Personal Cloud Storage**\n" +
      "   AI-powered file management with Stripe payments.\n" +
      "   • [Live Demo](https://personal-cloud-two.vercel.app/) | [GitHub](https://github.com/pramanikankush/personal-cloud.git)\n\n" +
      "6. **DocuMind**\n" +
      "   AI document intelligence chatbot with Gemini embeddings.\n" +
      "   • [Live Demo](https://cslvjnce36qtji4n7nrstq.streamlit.app/) | [GitHub](https://github.com/pramanikankush/DocuMind)";
  }

  // Specific project bypasses
  if (clean.includes('lexai') || clean.includes('sql enterprise') || clean.includes('text-to-sql') || clean.includes('text to sql')) {
    return "**Text-to-SQL Enterprise**\n\n" +
      "Natural language to SQL analytics platform with safe execution, schema understanding, and a Streamlit UI.\n\n" +
      "• **Tech Stack**: FastAPI, Streamlit, SQLAlchemy, ChromaDB, Python, Groq/Gemini\n" +
      "• [Live Demo](https://text-to-sql-enterprise-rag-u44ae2is6ppvvu77kxn5qh.streamlit.app)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/Text-To-Sql-Enterprise-RAG)";
  }

  if (clean.includes('youtube stats') || clean.includes('biomed') || clean.includes('medical rag') || clean.includes('biomed-rag')) {
    return "**BioMed RAG - Medical AI SaaS**\n\n" +
      "A professional, production-grade Medical Retrieval Augmented Generation (RAG) SaaS application featuring hybrid search, RRF confidence scoring, file library management, and system diagnostics.\n\n" +
      "• **Tech Stack**: FastAPI, Bootstrap, FAISS, Cohere, Groq (Llama 3)\n" +
      "• [Live Demo](https://biomed-rag-1.onrender.com)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/BioMed-RAG)";
  }

  if (clean.includes('plant health') || clean.includes('resume screening') || clean.includes('ats') || clean.includes('resume ats')) {
    return "**AI Resume ATS Platform**\n\n" +
      "Production-grade Applicant Tracking System with semantic matching via FAISS vector search, automated ATS scoring, batch processing, and PDF report generation.\n\n" +
      "• **Tech Stack**: FastAPI, Streamlit, FAISS, Groq, Gemini AI, ReportLab\n" +
      "• [Live Demo](https://ai-resume-ats-ho41.onrender.com/)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/AI-Resume-ATS)";
  }

  if (clean.includes('invoice scanner') || clean.includes('code explainer') || clean.includes('explainer') || clean.includes('code understanding')) {
    return "**Code Explainer Enterprise**\n\n" +
      "Production-ready GenAI platform for code understanding with architecture insights, Big-O complexity analysis, security smells, and generated JUnit tests. Note: Render hosted backend must be woken up via the Wake Backend link before using.\n\n" +
      "• **Tech Stack**: FastAPI, Next.js, Google Generative AI, Pydantic, Docker\n" +
      "• [Live Demo](https://ai-code-explainer-frontend.onrender.com)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/AI-Code-Explainer-)";
  }

  if (clean.includes('personal cloud') || clean.includes('cloud storage') || clean.includes('file management')) {
    return "**Personal Cloud Storage**\n\n" +
      "AI-powered file organization and secure cloud storage platform. Features intelligent file management, payment integration, responsive design, and smart search capabilities.\n\n" +
      "• **Tech Stack**: Next.js, Gemini AI, Stripe, Clerk Auth\n" +
      "• [Live Demo](https://personal-cloud-two.vercel.app/)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/personal-cloud.git)";
  }

  if (clean.includes('documind') || clean.includes('document intelligence') || clean.includes('pdf chat')) {
    return "**DocuMind**\n\n" +
      "AI-powered document intelligence chatbot. Upload PDFs, extract text, split into overlapping semantic chunks, embed using Google's Gemini embeddings, and chat with context grounding.\n\n" +
      "• **Tech Stack**: Streamlit, Gemini AI, FAISS, Python, Docker\n" +
      "• [Live Demo](https://cslvjnce36qtji4n7nrstq.streamlit.app/)\n" +
      "• [GitHub Repository](https://github.com/pramanikankush/DocuMind)";
  }

  return null;
};

// Singleton chat session manager
class GeminiChatManager {
  private static instance: GeminiChatManager;
  private cache = new ResponseCache();
  private rateLimiter = new RateLimiter();
  private pendingRequests = new Map<string, Promise<string>>();

  private constructor() { }

  static getInstance(): GeminiChatManager {
    if (!GeminiChatManager.instance) {
      GeminiChatManager.instance = new GeminiChatManager();
    }
    return GeminiChatManager.instance;
  }

  async sendMessage(message: string, history: ChatMessage[]): Promise<string> {
    const cacheKey = JSON.stringify([history.slice(-8), message]);

    // 1. Check static responses first (completely free)
    const staticRes = getStaticResponse(message);
    if (staticRes) {
      return staticRes;
    }

    // 2. Check rate limit
    if (!this.rateLimiter.checkLimit()) {
      const waitTime = this.rateLimiter.getSecondsToWait();
      return `⚠️ **Rate Limit Threshold Exceeded**\n\nProtocol system is cooling down to conserve token quota. Please retry in **${waitTime}s** to avoid API token exhaustion.`;
    }

    // 3. Check persistent localStorage cache
    const cachedResponse = this.cache.get(cacheKey);
    if (cachedResponse) {
      return cachedResponse;
    }

    // 4. Check if there's already a pending request (debouncing duplicate clicks)
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey)!;
    }

    // 5. Execute API request
    const requestPromise = this.executeRequest(message, history);
    this.pendingRequests.set(cacheKey, requestPromise);

    try {
      const response = await requestPromise;
      // Do not cache system malfunctions
      if (response && !response.startsWith("System Malfunction:") && !response.startsWith("Error:")) {
        this.cache.set(cacheKey, response);
      }
      return response;
    } finally {
      this.pendingRequests.delete(cacheKey);
    }
  }

  private async executeRequest(message: string, history: ChatMessage[]): Promise<string> {
    const result = await fetch('/api/portfolio-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history: history.slice(-8) }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!result.ok) {
      return 'Error: Live chat is unavailable. You can still ask about experience, projects, or the résumé.';
    }
    const { text } = await result.json();
    return text;
  }

  resetSession(): void {
    this.cache.clear();
  }
}

// Export the main function
export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const manager = GeminiChatManager.getInstance();
    return await manager.sendMessage(newMessage, history);
  } catch (error: any) {
    console.error("Gemini Service Error:", error);
    return `Error: ${error.message || "Failed to connect to AI service"}`;
  }
};

// Export reset function for testing or manual reset
export const resetGeminiSession = (): void => {
  GeminiChatManager.getInstance().resetSession();
};
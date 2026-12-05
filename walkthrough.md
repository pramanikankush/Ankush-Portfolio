# Walkthrough: Portfolio Project Updates

We have completed the deployment of four new projects and added a sixth project to Ankush Pramanik's AI portfolio.

## Changes Completed

### 1. Project Updates
- **Project 1: Text-to-SQL Enterprise** (Replaced LexAI)
  - Natural language to SQL analytics platform.
  - Streamlit UI preview screenshot generated and integrated.
  - Gemini AI digital twin instructions updated.
  - Live Demo: `https://text-to-sql-enterprise-rag-u44ae2is6ppvvu77kxn5qh.streamlit.app`
- **Project 2: BioMed RAG** (Replaced YouTube Stats Builder)
  - Medical RAG SaaS platform with hybrid search & diagnostics.
  - Screenshot of Medical Assistant chat feed added to assets.
  - Gemini AI digital twin instructions updated.
  - Live Demo: `https://biomed-rag-1.onrender.com`
- **Project 3: AI Resume ATS Platform** (Replaced Plant Health Analyzer)
  - Semantic Applicant Tracking System scoring platform.
  - Dashboard screenshot added to assets.
  - Gemini AI digital twin instructions updated.
  - Live Demo: `https://ai-resume-ats-ho41.onrender.com/`
- **Project 4: Code Explainer Enterprise** (Replaced Smart Invoice Scanner)
  - GenAI platform for deep code understanding & test generation.
  - Screenshot of analysis dashboard added to assets.
  - Gemini AI digital twin instructions updated.
  - Added a **Wake Backend** action button to spin up Render API from idle state.
  - Live Demo: `https://ai-code-explainer-frontend.onrender.com`
- **Project 6: DocuMind** (New 6th Project Addition)
  - Document intelligence chatbot with Gemini embeddings and FAISS.
  - Screenshot added to assets.
  - Grid layout expanded to display 6 projects (INDEX: 001 - 006).
  - Gemini AI digital twin instructions updated.
  - Live Demo: `https://cslvjnce36qtji4n7nrstq.streamlit.app/`

### 2. General updates
- Modified `components/Projects.tsx` to handle optional `backendLink` for Render-hosted cold-starts.
- Modified `components/AiAgent.tsx` to update project count and list.
- Modified `services/geminiService.ts` to update chatbot knowledge base, static responses, and keyword bypass triggers.
- Modified `README.md` to list the new active deployments.

## Verification
- Verified production build successfully via `npm run build`.
- Page layout verified via Playwright screenshot capturing.
- Pushed all changes successfully to GitHub.

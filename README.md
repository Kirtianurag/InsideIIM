# AlphaResearch AI - Autonomous Investment Research Agent

## Overview — what it does
AlphaResearch AI is a full-stack, autonomous investment research application. It takes a company name as input and orchestrates an AI agent to perform real-time web research, extract fundamental business data, analyze key risks, and output a structured investment decision (INVEST or PASS). The application features a sleek, modern UI that displays the agent's thought process step-by-step in real-time.

## How to run it — setup and run steps
### Prerequisites
- Node.js (v18 or higher)
- API Keys for **Google Gemini** (`GEMINI_API_KEY`) and **Tavily** (`TAVILY_API_KEY`).

### 1. Server Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Rename `.env.example` to `.env` and insert your API keys:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key_here
   TAVILY_API_KEY=your_tavily_api_key_here
   ```
4. Start the backend server: `npm run dev` (or `node src/index.js`). The server will run on `http://localhost:3000`.

### 2. Client Setup
1. Open a new terminal and navigate to the `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Start the Vite dev server: `npm run dev`
4. Open the provided localhost URL (e.g., `http://localhost:5173`) in your browser.

## How it works — your approach and architecture
The architecture is divided into a **React/Vite Frontend** and a **Node.js/Express Backend**.

1. **AI Orchestration (Backend)**: I used **LangGraph.js** to build a multi-node state graph representing the research workflow:
   - `research_node`: Uses the **Tavily REST API** to scrape the web for the latest financial news and company context.
   - `analyze_fundamentals_node`: Passes the scraped data to Gemini to extract business fundamentals and competitive position.
   - `analyze_risk_node`: Passes the scraped data to Gemini to evaluate market, regulatory, and financial risks.
   - `decision_node`: Uses Gemini's structured output capability (via **Zod**) to synthesize all previous context into a strict JSON schema containing the final `INVEST/PASS` decision, reasoning, and sources.
2. **Streaming (Communication)**: Instead of making the user wait 15-30 seconds for a response, the backend uses **Server-Sent Events (SSE)** to stream LangGraph node execution events directly to the client.
3. **Frontend Presentation**: A React client consumes the SSE stream via the native `fetch` API and a `ReadableStream`. It dynamically updates a loading UI as each node completes, culminating in a beautiful Tailwind CSS-styled result dashboard.

## Key decisions & trade-offs
- **Gemini 2.5 Flash over Pro Models**: During testing, I encountered `429 Quota Exceeded` errors with Gemini Pro models on the free tier. I consciously switched to `gemini-2.5-flash` because it has a significantly more generous free tier while still reasoning exceptionally well.
- **Native Fetch for Tavily over Langchain Tooling**: I opted to build a custom Native Fetch tool for Tavily instead of relying on `@langchain/community`. This decision was made to avoid versioning conflicts and brittle exports in Langchain's rapidly changing ecosystem, ensuring greater stability.
- **Plain JavaScript vs TypeScript**: I chose plain JavaScript for rapid prototyping and simplicity, though TypeScript would have provided better type safety across the LangGraph state.

## Example runs
### Apple
- **Decision:** `INVEST` (High Confidence)
- **Summary:** Apple shows strong fundamentals with diverse revenue streams and a loyal ecosystem, despite slight risks regarding anti-trust regulations.
- **Positives:** Consistent services growth, immense cash reserves, strong brand loyalty.
- **Risks:** Regulatory scrutiny in the EU and US, reliance on iPhone sales.

## What you would improve with more time
1. **Multi-Agent Architecture**: Separate the single graph into specialized sub-graphs (e.g., a dedicated Risk Analyst Agent, Financial Analyst Agent, and Lead Portfolio Manager).
2. **Historical Data Integration**: Integrate a financial API (like Yahoo Finance or AlphaVantage) to pull hard numbers (P/E ratios, historical charts) alongside the qualitative web search.
3. **Caching & Database**: Add a Redis cache or a MongoDB database so the same company isn't researched twice in one day, saving API tokens and reducing latency.

const { StateGraph, START, END } = require("@langchain/langgraph");
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const { HumanMessage, SystemMessage } = require("@langchain/core/messages");
const { getSearchTool } = require("./tools");
const { OutputSchema } = require("./schema");
const { z } = require("zod");

// Define Graph State
const GraphState = {
  company: {
    value: (x, y) => y ?? x,
    default: () => ""
  },
  search_results: {
    value: (x, y) => y ?? x,
    default: () => ""
  },
  fundamentals: {
    value: (x, y) => y ?? x,
    default: () => ""
  },
  risks: {
    value: (x, y) => y ?? x,
    default: () => ""
  },
  final_decision: {
    value: (x, y) => y ?? x,
    default: () => null
  },
  sources_used: {
    value: (x, y) => (y ? [...x, ...y] : x),
    default: () => []
  }
};

const setupGraph = () => {
  // Use Gemini via ChatGoogleGenerativeAI
  const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    temperature: 0,
    apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY,
  });

  const searchTool = getSearchTool();

  // Nodes
  const researchNode = async (state) => {
    const { company } = state;
    
    // Perform search
    const query = `${company} company recent news, financials, competitive landscape`;
    const searchRes = await searchTool.invoke(query);
    
    // Search tool returns a JSON string, let's parse it to extract URLs
    let parsedRes = [];
    let sources = [];
    try {
      parsedRes = JSON.parse(searchRes);
      sources = parsedRes.map(res => res.url);
    } catch (e) {
      console.warn("Failed to parse search results as JSON", e);
    }

    return { 
      search_results: searchRes,
      sources_used: sources
    };
  };

  const analyzeFundamentalsNode = async (state) => {
    const { company, search_results } = state;
    const prompt = `Analyze the following search results for ${company} and summarize its business fundamentals, competitive position, and financial health:\n\n${search_results}`;
    const response = await llm.invoke([new HumanMessage(prompt)]);
    return { fundamentals: response.content };
  };

  const analyzeRiskNode = async (state) => {
    const { company, search_results } = state;
    const prompt = `Based on the following search results for ${company}, identify key risks including market, regulatory, financial, and execution risks:\n\n${search_results}`;
    const response = await llm.invoke([new HumanMessage(prompt)]);
    return { risks: response.content };
  };

  const decisionNode = async (state) => {
    const { company, fundamentals, risks, sources_used } = state;
    const prompt = `You are an expert AI Investment Research Agent.
You need to synthesize the research for the company ${company}.
Make a final "INVEST" or "PASS" decision with reasoning.

Fundamentals:
${fundamentals}

Risks:
${risks}

Output must be in JSON matching the specified schema.
Company Name: ${company}
`;

    const structuredLlm = llm.withStructuredOutput(OutputSchema, { name: "decision" });
    const response = await structuredLlm.invoke([
      new SystemMessage("You are an expert investment analyst."),
      new HumanMessage(prompt)
    ]);

    // Attach sources used
    const finalDecision = {
      ...response,
      sources_used: sources_used
    };

    return { final_decision: finalDecision };
  };

  // Construct Graph
  const builder = new StateGraph({ channels: GraphState })
    .addNode("research_node", researchNode)
    .addNode("analyze_fundamentals_node", analyzeFundamentalsNode)
    .addNode("analyze_risk_node", analyzeRiskNode)
    .addNode("decision_node", decisionNode)
    .addEdge(START, "research_node")
    .addEdge("research_node", "analyze_fundamentals_node")
    .addEdge("analyze_fundamentals_node", "analyze_risk_node")
    .addEdge("analyze_risk_node", "decision_node")
    .addEdge("decision_node", END);

  return builder.compile();
};

module.exports = {
  setupGraph
};

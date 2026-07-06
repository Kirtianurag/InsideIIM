const express = require("express");
const { setupGraph } = require("../graph");

const router = express.Router();

router.post("/", async (req, res) => {
  const { companyName } = req.body;

  if (!companyName || typeof companyName !== "string" || companyName.trim() === "") {
    return res.status(400).json({ error: "Invalid or missing company name." });
  }

  // Set headers for Server-Sent Events
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  // Helper function to send SSE messages
  const sendEvent = (eventData) => {
    res.write(`data: ${JSON.stringify(eventData)}\n\n`);
  };

  try {
    const graph = setupGraph();

    // Stream graph execution events
    const stream = await graph.stream({ company: companyName });

    for await (const chunk of stream) {
      // chunk will have a key corresponding to the node that just executed
      const nodeName = Object.keys(chunk)[0];
      
      let stepName = "";
      if (nodeName === "research_node") stepName = "research";
      if (nodeName === "analyze_fundamentals_node") stepName = "fundamentals";
      if (nodeName === "analyze_risk_node") stepName = "risk";

      if (stepName) {
        sendEvent({
          step: stepName,
          status: "done",
          message: `Completed ${stepName}`
        });
      }

      if (nodeName === "decision_node") {
        sendEvent({
          step: "final",
          status: "done",
          result: chunk[nodeName].final_decision
        });
      }
    }
  } catch (error) {
    console.error("Error during research pipeline:", error);
    sendEvent({
      step: "error",
      status: "error",
      message: error.message || "An error occurred during analysis"
    });
  } finally {
    res.end();
  }
});

module.exports = router;

const express = require("express");
const cors = require("cors");
const detectDomain = require("./src/domain/detector");
const solvers = require("./src/solvers");
const { formatResult } = require("./src/utils/formatter");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= ROUTE ================= */

app.post("/solve", (req, res) => {
  const { problem } = req.body;

  if (!problem) {
    return res.status(400).json({ error: "No problem provided" });
  }

  try {
    const domain = detectDomain(problem);

    let rawResult;

    if (solvers[domain]) {
      rawResult = solvers[domain](problem);
    } else {
      rawResult = {
        domain: "unknown",
        problem_interpretation: "The system could not automatically identify the physics domain for this problem.",
        conceptual_explanation: "Try using keywords like 'velocity', 'force', 'energy', 'momentum', or 'orbit'.",
        final_answer: "Could not solve.",
        step_by_step_solution: ["Please refine your question."]
      };
    }

    // Ensure strict JSON format
    const formattedResult = formatResult(rawResult);
    console.log("SENDING RESULT:", JSON.stringify(formattedResult, null, 2)); // DEBUG
    res.json(formattedResult);

  } catch (error) {
    console.error("Solver Error:", error);
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message
    });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Physics Server running on port 5000");
});

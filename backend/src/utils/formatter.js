/**
 * Formats the solver result into the strict JSON structure required by the "Professor" persona.
 * Validates that all required fields are present.
 */
const formatResult = (data) => {
  const requiredFields = [
    "domain",
    "problem_interpretation",
    "identified_variables",
    "unknowns",
    "assumptions",
    "laws_and_principles_used",
    "why_each_law_applies",
    "formulas_used",
    "symbolic_derivation_steps",
    "numerical_substitution_steps",
    "intermediate_calculations",
    "dimensional_check",
    "step_by_step_solution",
    "final_answer",
    "units",
    "result_interpretation",
    "conceptual_explanation",
    "real_world_application",
    "visualization_type"
  ];

  const result = {};

  requiredFields.forEach(field => {
    if (data[field] === undefined) {
      console.warn(`Warning: Missing field "${field}" in solver result.`);
      result[field] = null; // or generic default
    } else {
      result[field] = data[field];
    }
  });

  // Attach simulation if present, otherwise null
  if (data.simulation) {
    result.simulation = data.simulation;
  } else {
    result.simulation = null;
  }

  // Attach final_values if present (for dashboard results)
  if (data.final_values) {
    result.final_values = data.final_values;
  } else {
    result.final_values = null;
  }

  return result;
};

module.exports = { formatResult };

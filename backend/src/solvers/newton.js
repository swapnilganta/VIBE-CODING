const solveNewton = (problem) => {
    // Regex for Newton's Law variables
    const mMatch = problem.match(/(\d+(\.\d+)?)\s*kg/i);
    const aMatch = problem.match(/(\d+(\.\d+)?)\s*m\/s\^?2/i);
    const fMatch = problem.match(/(\d+(\.\d+)?)\s*n(ewtons?)?\b/i);

    const m = mMatch ? Number(mMatch[1]) : null;
    const a = aMatch ? Number(aMatch[1]) : null;
    const F = fMatch ? Number(fMatch[1]) : null;

    // CASE 1: Solve for Force (F = ma) - Default or specific
    if (m !== null && a !== null) {
        const calcF = m * a;
        return {
            domain: "newton_mechanics",
            problem_interpretation: "Calculating net force given mass and acceleration.",
            identified_variables: { mass: `${m} kg`, acceleration: `${a} m/s²` },
            unknowns: ["Force (F)"],
            assumptions: ["Frictionless surface", "Constant mass"],
            laws_and_principles_used: ["Newton's Second Law"],
            why_each_law_applies: ["F=ma relates force to motion."],
            formulas_used: ["F = m * a"],
            symbolic_derivation_steps: ["F = m * a"],
            numerical_substitution_steps: [`F = ${m} * ${a}`],
            intermediate_calculations: [],
            dimensional_check: "kg * m/s² = N. Consistent.",
            step_by_step_solution: ["1. Identify mass and acceleration.", "2. Multiply them."],
            final_answer: `Force: ${calcF.toFixed(2)} N`,
            units: "N",
            result_interpretation: "The force required to sustain this acceleration.",
            conceptual_explanation: "Force provides the push needed to change velocity.",
            real_world_application: "Engine thrust, rocket launch.",
            visualization_type: "force_vector",
            simulation: { type: "force_vector", parameters: { mass: m, acceleration: a, force: calcF } }
        };
    }

    // CASE 2: Solve for Acceleration (a = F/m)
    if (F !== null && m !== null) {
        const calcA = F / m;
        return {
            domain: "newton_mechanics",
            problem_interpretation: "Calculating acceleration produced by a given force on a mass.",
            identified_variables: { force: `${F} N`, mass: `${m} kg` },
            unknowns: ["Acceleration (a)"],
            assumptions: ["No friction"],
            laws_and_principles_used: ["Newton's Second Law"],
            why_each_law_applies: ["a = F/m describes how force creates motion."],
            formulas_used: ["a = F / m"],
            symbolic_derivation_steps: ["Rearrange F=ma to a = F/m"],
            numerical_substitution_steps: [`a = ${F} / ${m}`],
            intermediate_calculations: [],
            dimensional_check: "N / kg = m/s². Consistent.",
            step_by_step_solution: ["1. Identify Force and Mass.", "2. Divide Force by Mass."],
            final_answer: `Acceleration: ${calcA.toFixed(2)} m/s²`,
            units: "m/s²",
            result_interpretation: "The object will speed up at this rate.",
            conceptual_explanation: "Lighter objects accelerate faster under the same force.",
            real_world_application: "Car acceleration, elevator safety.",
            visualization_type: "force_vector",
            simulation: { type: "force_vector", parameters: { mass: m, acceleration: calcA, force: F } }
        };
    }

    // CASE 3: Solve for Mass (m = F/a)
    if (F !== null && a !== null) {
        const calcM = F / a;
        return {
            domain: "newton_mechanics",
            problem_interpretation: "Calculating mass of an object based on force and acceleration.",
            identified_variables: { force: `${F} N`, acceleration: `${a} m/s²` },
            unknowns: ["Mass (m)"],
            assumptions: ["No other forces"],
            laws_and_principles_used: ["Newton's Second Law"],
            why_each_law_applies: ["m = F/a"],
            formulas_used: ["m = F / a"],
            symbolic_derivation_steps: ["Rearrange F=ma to m = F/a"],
            numerical_substitution_steps: [`m = ${F} / ${a}`],
            intermediate_calculations: [],
            dimensional_check: "N / (m/s²) = kg. Consistent.",
            step_by_step_solution: ["1. Identify Force and Acceleration.", "2. Divide Force by Acceleration."],
            final_answer: `Mass: ${calcM.toFixed(2)} kg`,
            units: "kg",
            result_interpretation: "This is the inertial mass of the object.",
            conceptual_explanation: "Mass is resistance to acceleration.",
            real_world_application: "Weighing scales (using gravity as acceleration).",
            visualization_type: "force_vector",
            simulation: { type: "force_vector", parameters: { mass: calcM, acceleration: a, force: F } }
        };
    }

    // Fallback
    return {
        domain: "newton_mechanics",
        problem_interpretation: "Insufficient data for Newton's Law.",
        identified_variables: {},
        unknowns: [],
        assumptions: [],
        laws_and_principles_used: [],
        why_each_law_applies: [],
        formulas_used: [],
        symbolic_derivation_steps: [],
        numerical_substitution_steps: [],
        intermediate_calculations: [],
        dimensional_check: "",
        step_by_step_solution: ["Need at least two variables (m, a, or F)."],
        final_answer: "Insufficient Data",
        units: "",
        result_interpretation: "",
        conceptual_explanation: "",
        real_world_application: "",
        visualization_type: "none",
        simulation: null
    };
};

module.exports = solveNewton;

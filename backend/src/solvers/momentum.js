const solveMomentum = (problem) => {
    const mMatch = problem.match(/(\d+)\s*kg/);
    const vMatch = problem.match(/(\d+)\s*m\/s/);

    const m = mMatch ? Number(mMatch[1]) : 2;
    const v = vMatch ? Number(vMatch[1]) : 5;

    const p = m * v;

    return {
        domain: "momentum",
        problem_interpretation: "An object with mass is moving at a certain velocity. We are calculating its linear momentum.",
        identified_variables: {
            mass: `${m} kg`,
            velocity: `${v} m/s`
        },
        unknowns: ["Momentum (p)"],
        assumptions: [
            "Velocity is constant at the instant evaluated.",
            "The object is treated as a point mass.",
            "System is isolated (if considering conservation)."
        ],
        laws_and_principles_used: [
            "Definition of Linear Momentum"
        ],
        why_each_law_applies: [
            "Momentum is defined as the product of an object's mass and its velocity."
        ],
        formulas_used: [
            "p = m * v"
        ],
        symbolic_derivation_steps: [
            "Use the formula p = m * v directly."
        ],
        numerical_substitution_steps: [
            `p = ${m} kg * ${v} m/s`
        ],
        intermediate_calculations: [],
        dimensional_check: "kg * m/s = kg·m/s. Consistent.",
        step_by_step_solution: [
            "1. Identify the object's mass and velocity.",
            "2. Multiply mass by velocity to find momentum."
        ],
        final_answer: `Momentum: ${p.toFixed(2)} kg·m/s`,
        units: "kg·m/s",
        result_interpretation: "The object possesses this quantity of motion, which represents how difficult it would be to stop it.",
        conceptual_explanation: "Momentum is 'mass in motion'. A heavy object moving slowly can have the same momentum as a light object moving fast. It's a vector quantity, meaning direction matters.",
        real_world_application: "Analyzing collisions in car crashes, sports (billiards, bowling), and rocket propulsion.",
        visualization_type: "momentum",
        simulation: {
            type: "momentum",
            parameters: {
                mass: m,
                velocity: v,
                momentum: p
            }
        }
    };
};

module.exports = solveMomentum;

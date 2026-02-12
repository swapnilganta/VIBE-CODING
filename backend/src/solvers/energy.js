const solveWorkEnergy = (problem) => {
    // Regex
    const fMatch = problem.match(/(\d+(\.\d+)?)\s*n(ewtons?)?\b/i);
    const dMatch = problem.match(/(\d+(\.\d+)?)\s*m(eters)?\b/i);
    const mMatch = problem.match(/(\d+(\.\d+)?)\s*kg/i);
    const vMatch = problem.match(/(\d+(\.\d+)?)\s*m\/s/i);
    const hMatch = problem.match(/(\d+(\.\d+)?)\s*m(eters)?\b.*height/i) || problem.match(/height.*(\d+(\.\d+)?)\s*m/i);

    const F = fMatch ? Number(fMatch[1]) : null;
    const d = dMatch ? Number(dMatch[1]) : null;
    const m = mMatch ? Number(mMatch[1]) : null;
    const v = vMatch ? Number(vMatch[1]) : null;
    const h = hMatch ? Number(hMatch[1]) : null;
    const g = 9.8;

    // CASE 1: Kinetic Energy (KE = 0.5 * m * v^2)
    if (m !== null && v !== null && !problem.includes("potential") && !problem.includes("work")) {
        const ke = 0.5 * m * v * v;
        return {
            domain: "work_energy",
            problem_interpretation: "Calculating Kinetic Energy of a moving object.",
            identified_variables: { mass: `${m} kg`, velocity: `${v} m/s` },
            unknowns: ["Kinetic Energy (KE)"],
            assumptions: ["Classic approximation (non-relativistic)"],
            laws_and_principles_used: ["Kinetic Energy Formula"],
            why_each_law_applies: ["Energy of motion depends on mass and speed."],
            formulas_used: ["KE = ½mv²"],
            symbolic_derivation_steps: ["Square velocity, multiply by mass, divide by 2."],
            numerical_substitution_steps: [`KE = 0.5 * ${m} * (${v})²`],
            intermediate_calculations: [`v² = ${v * v}`],
            dimensional_check: "kg * (m/s)² = Joules. Consistent.",
            step_by_step_solution: ["1. Identify mass and velocity.", "2. Apply KE = 0.5*m*v^2."],
            final_answer: `Kinetic Energy: ${ke.toFixed(2)} J`,
            units: "J",
            result_interpretation: "The energy possessed due to motion.",
            conceptual_explanation: "A fast moving heavy object has a lot of energy.",
            real_world_application: "Car crash safety ratings.",
            visualization_type: "energy_bar",
            simulation: {
                type: "energy_bar",
                parameters: { mass: m, velocity: v, work: ke, mode: "kinetic" }
            }
        };
    }

    // CASE 2: Potential Energy (PE = mgh)
    if (m !== null && h !== null) {
        const pe = m * g * h;
        return {
            domain: "work_energy",
            problem_interpretation: "Calculating Gravitational Potential Energy.",
            identified_variables: { mass: `${m} kg`, height: `${h} m`, gravity: `${g} m/s²` },
            unknowns: ["Potential Energy (PE)"],
            assumptions: ["Gravity is constant"],
            laws_and_principles_used: ["Gravitational Potential Energy"],
            why_each_law_applies: ["Energy stored due to height."],
            formulas_used: ["PE = mgh"],
            symbolic_derivation_steps: ["Multiply mass, gravity, and height."],
            numerical_substitution_steps: [`PE = ${m} * ${g} * ${h}`],
            intermediate_calculations: [],
            dimensional_check: "kg * m/s² * m = J. Consistent.",
            step_by_step_solution: ["1. Identify mass and height.", "2. Use PE = mgh."],
            final_answer: `Potential Energy: ${pe.toFixed(2)} J`,
            units: "J",
            result_interpretation: "Energy stored due to position.",
            conceptual_explanation: "The higher you lift something, the more potential it has to do work when dropped.",
            real_world_application: "Hydroelectric dams.",
            visualization_type: "energy_bar",
            simulation: {
                type: "energy_bar",
                parameters: { mass: m, height: h, gravity: g, work: pe, mode: "potential" }
            }
        };
    }

    // CASE 3: Work (W = Fd) - Default fallback logic
    const calcF = F || 10;
    const calcD = d || 5;
    const work = calcF * calcD;

    return {
        domain: "work_energy",
        problem_interpretation: "Calculating Work Done by a force.",
        identified_variables: { force: `${calcF} N`, distance: `${calcD} m` },
        unknowns: ["Work (W)"],
        assumptions: ["Force parallel to motion"],
        laws_and_principles_used: ["Definition of Work"],
        why_each_law_applies: ["Work is force over distance."],
        formulas_used: ["W = F * d"],
        symbolic_derivation_steps: ["W = Fd"],
        numerical_substitution_steps: [`W = ${calcF} * ${calcD}`],
        intermediate_calculations: [],
        dimensional_check: "N * m = J. Consistent.",
        step_by_step_solution: ["1. Identify Force and Distance.", "2. Multiply them."],
        final_answer: `Work: ${work.toFixed(2)} J`,
        units: "J",
        result_interpretation: "Energy transferred.",
        conceptual_explanation: "Pushing something makes you lose energy and the object gain it.",
        real_world_application: "Pushing a box.",
        visualization_type: "energy_bar",
        simulation: {
            type: "energy_bar",
            parameters: { force: calcF, distance: calcD, work: work, mode: "work" }
        }
    };
};

module.exports = solveWorkEnergy;

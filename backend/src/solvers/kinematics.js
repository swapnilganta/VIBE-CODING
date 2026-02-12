const solveKinematics = (problem) => {
    // Regex Patterns
    const vMatch = problem.match(/(\d+(\.\d+)?)\s*m\/s/i);
    const uMatch = problem.match(/initial.*(\d+(\.\d+)?)\s*m\/s/i) || problem.match(/starts.*(\d+(\.\d+)?)\s*m\/s/i);
    const angleMatch = problem.match(/(\d+(\.\d+)?)\s*degree/i);
    const tMatch = problem.match(/(\d+(\.\d+)?)\s*s(ecc?onds)?/i);
    const aMatch = problem.match(/(\d+(\.\d+)?)\s*m\/s\^?2/i);
    const dMatch = problem.match(/(\d+(\.\d+)?)\s*m(eters)?\b/i);

    // Detected Values
    const v = vMatch ? Number(vMatch[1]) : null; // Final velocity or general velocity
    const u = uMatch ? Number(uMatch[1]) : 0; // Initial velocity (default 0 if not specified but context implies acceleration)
    const angle = angleMatch ? Number(angleMatch[1]) : null;
    const t = tMatch ? Number(tMatch[1]) : null;
    const a = aMatch ? Number(aMatch[1]) : null;
    const d = dMatch ? Number(dMatch[1]) : null;
    const g = 9.8;

    // SCENARIO 1: Projectile Motion (If angle is present)
    if (angle !== null && v !== null) {
        const angleRad = (angle * Math.PI) / 180;
        const time = (2 * v * Math.sin(angleRad)) / g;
        const maxHeight = (v * v * Math.sin(angleRad) ** 2) / (2 * g);
        const range = (v * v * Math.sin(2 * angleRad)) / g;

        return {
            domain: "kinematics",
            problem_interpretation: "Projectile motion detected. Analyzing flight path using initial velocity and angle.",
            identified_variables: {
                initial_velocity: `${v} m/s`,
                launch_angle: `${angle}°`,
                gravity: `${g} m/s²`
            },
            unknowns: ["Time of Flight", "Max Height", "Range"],
            assumptions: ["No air resistance", "Level ground"],
            laws_and_principles_used: ["Kinematic Equations for Projectile Motion"],
            why_each_law_applies: ["Gravity is the only acceleration acting on the object."],
            formulas_used: [
                "t = (2 * v * sin(θ)) / g",
                "H = (v² * sin²(θ)) / (2g)",
                "R = (v² * sin(2θ)) / g"
            ],
            symbolic_derivation_steps: [
                "Vertical comp: vy = v*sin(θ)",
                "Time to peak: t_up = vy/g",
                "Total time: t = 2 * t_up"
            ],
            numerical_substitution_steps: [
                `t = (2 * ${v} * sin(${angle})) / 9.8`
            ],
            intermediate_calculations: [],
            dimensional_check: "Consistent (s, m).",
            step_by_step_solution: [
                "1. Resolve velocity vectors.",
                "2. Calculate time of flight.",
                "3. Calculate max height and range."
            ],
            final_answer: `Time: ${time.toFixed(2)}s, Height: ${maxHeight.toFixed(2)}m, Range: ${range.toFixed(2)}m`,
            final_values: {
                time_of_flight: time,
                max_height: maxHeight,
                range: range
            },
            units: "s, m",
            result_interpretation: "The object follows a parabolic trajectory.",
            conceptual_explanation: "The horizontal velocity remains constant, while gravity affects vertical velocity.",
            real_world_application: "Sports ballistics, water fountains.",
            visualization_type: "projectile",
            simulation: {
                type: "projectile",
                parameters: { velocity: v, angle, gravity: g }
            }
        };
    }

    // SCENARIO 2: 1D Acceleration (Car/Runner)
    // Case A: Find Distance (s = ut + 0.5at^2) | Given: u, t, a
    if (t !== null && a !== null) {
        const vel = u || v || 0; // Use u if found, else v as initial, else 0
        const dist = (vel * t) + (0.5 * a * t * t);
        const finalV = vel + (a * t);

        return {
            domain: "kinematics",
            problem_interpretation: "1D Linear Motion. Calculating distance covered under constant acceleration.",
            identified_variables: {
                initial_velocity: `${vel} m/s`,
                acceleration: `${a} m/s²`,
                time: `${t} s`
            },
            unknowns: ["Distance (s)", "Final Velocity (v)"],
            assumptions: ["Acceleration is constant", "Motion is in a straight line"],
            laws_and_principles_used: ["SUVAT Equations"],
            why_each_law_applies: ["The object moves in one dimension with constant acceleration."],
            formulas_used: [
                "s = ut + ½at²",
                "v = u + at"
            ],
            symbolic_derivation_steps: ["Substitute known values into the Second Equation of Motion."],
            numerical_substitution_steps: [`s = (${vel}*${t}) + 0.5*${a}*${t}²`],
            intermediate_calculations: [],
            dimensional_check: "m = (m/s)*s + (m/s²)*s². Consistent.",
            step_by_step_solution: [
                "1. Identify initial velocity (u), acceleration (a), and time (t).",
                "2. Select the formula s = ut + ½at².",
                "3. Substitute values and calculate."
            ],
            final_answer: `Distance: ${dist.toFixed(2)} m, Final Velocity: ${finalV.toFixed(2)} m/s`,
            final_values: {
                distance: dist,
                final_velocity: finalV
            },
            units: "m, m/s",
            result_interpretation: `The object travels ${dist.toFixed(2)} meters in ${t} seconds.`,
            conceptual_explanation: "Acceleration increases the velocity over time, causing the object to cover more distance in each subsequent second.",
            real_world_application: "Vehicle braking distance, drag racing.",
            visualization_type: "force_vector", // Re-use vector view for now
            simulation: {
                type: "force_vector",
                parameters: { mass: 10, acceleration: a, force: 10 * a } // Mock for vis
            }
        };
    }

    // SCENARIO 3: Find Time (v = u + at) | Given: u, v, a
    if (u !== null && v !== null && a !== null && t === null) {
        const timeCalc = (v - u) / a;

        return {
            domain: "kinematics",
            problem_interpretation: "1D Linear Motion. Calculating time required to change velocity.",
            identified_variables: { initial_velocity: `${u} m/s`, final_velocity: `${v} m/s`, acceleration: `${a} m/s²` },
            unknowns: ["Time (t)"],
            assumptions: ["Constant acceleration"],
            laws_and_principles_used: ["First Equation of Motion"],
            why_each_law_applies: ["Constraint acceleration relates velocity change to time."],
            formulas_used: ["t = (v - u) / a"],
            symbolic_derivation_steps: ["Rearrange v = u + at to solve for t."],
            numerical_substitution_steps: [`t = (${v} - ${u}) / ${a}`],
            intermediate_calculations: [],
            dimensional_check: "s = (m/s) / (m/s²). Consistent.",
            step_by_step_solution: ["1. Find change in velocity.", "2. Divide by acceleration."],
            final_answer: `Time: ${timeCalc.toFixed(2)} s`,
            final_values: {
                time: timeCalc
            },
            units: "s",
            result_interpretation: `It takes ${timeCalc.toFixed(2)} seconds to reach the target velocity.`,
            conceptual_explanation: "Acceleration is the rate of change of velocity. Time is the duration needed for that change.",
            real_world_application: "0-60 mph car tests.",
            visualization_type: "force_vector",
            simulation: { type: "force_vector", parameters: { mass: 10, acceleration: a, force: 10 * a } }
        };

    }

    // Default Fallback (Basic Projectile if partial data)
    return {
        domain: "kinematics",
        problem_interpretation: "Unclear kinematics problem. Defaulting to standard projectile assumptions.",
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
        step_by_step_solution: ["Please provide more specific details (e.g., 'car accelerates at 5 m/s² for 10s')."],
        final_answer: "Insufficient Data",
        units: "",
        result_interpretation: "Could not solve.",
        conceptual_explanation: "Kinematics deals with motion. Depending on variables (distance, time, acceleration), different formulas apply.",
        real_world_application: "",
        visualization_type: "none",
        simulation: null
    };
};

module.exports = solveKinematics;

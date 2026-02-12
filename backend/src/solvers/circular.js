const solveCircular = (problem) => {
    const vMatch = problem.match(/(\d+)\s*m\/s/);
    const rMatch = problem.match(/(\d+)\s*m/);

    const v = vMatch ? Number(vMatch[1]) : 10;
    const r = rMatch ? Number(rMatch[1]) : 5;

    const ac = (v * v) / r;

    return {
        domain: "circular_motion",
        problem_interpretation: "An object is moving in a circular path with a constant speed. We are calculating the centripetal acceleration acting towards the center of the circle.",
        identified_variables: {
            velocity: `${v} m/s`,
            radius: `${r} m`
        },
        unknowns: ["Centripetal Acceleration (ac)"],
        assumptions: [
            "Motion is uniform circular motion (constant speed).",
            "Radius is constant."
        ],
        laws_and_principles_used: [
            "Centripetal Acceleration formula"
        ],
        why_each_law_applies: [
            "For an object to move in a circle, there must be an acceleration directed towards the center, related to its speed and the circle's radius."
        ],
        formulas_used: [
            "ac = v² / r"
        ],
        symbolic_derivation_steps: [
            "Use the standard formula for centripetal acceleration."
        ],
        numerical_substitution_steps: [
            `ac = (${v} m/s)² / ${r} m`
        ],
        intermediate_calculations: [
            `v² = ${v * v} m²/s²`
        ],
        dimensional_check: "(m/s)² / m = (m²/s²) / m = m/s². Consistent.",
        step_by_step_solution: [
            "1. Identify the speed of the object and the radius of the circular path.",
            "2. Square the velocity.",
            "3. Divide the squared velocity by the radius."
        ],
        final_answer: `Centripetal Acceleration: ${ac.toFixed(2)} m/s²`,
        units: "m/s²",
        result_interpretation: "This is the rate at which the velocity vector changes direction towards the center of the circle.",
        conceptual_explanation: "Even if speed is constant, an object moving in a circle is accelerating because its direction is constantly changing. This acceleration pulls it toward the center.",
        real_world_application: "Designing banked curves for roads, satellites orbiting Earth, and centrifuges.",
        visualization_type: "circular_motion",
        simulation: {
            type: "circular_motion",
            parameters: {
                velocity: v,
                radius: r,
                centripetal_acceleration: ac
            }
        }
    };
};

module.exports = solveCircular;

const detectDomain = (problem) => {
    const text = problem.toLowerCase();

    // Energy: joule, work, energy, power, kinetic, potential
    if (
        text.includes("energy") ||
        text.includes("work") ||
        text.includes("power") ||
        text.includes("joule") ||
        text.includes("spring constant")
    ) {
        return "work_energy";
    }

    // Circular: radius, circular, centripetal, orbit, revolution
    if (
        text.includes("circular") ||
        text.includes("radius") ||
        text.includes("orbit") ||
        text.includes("centripetal")
    ) {
        return "circular_motion";
    }

    // Momentum: momentum, collision, impulse, collide
    if (
        text.includes("momentum") ||
        text.includes("collision") ||
        text.includes("impulse") ||
        text.includes("collide")
    ) {
        return "momentum";
    }

    // Newton: force, mass, acceleration, f=ma, newton
    if (
        text.includes("force") ||
        (text.includes("mass") && text.includes("acceleration")) ||
        text.includes("newton") ||
        text.includes("pulley") ||
        text.includes("tension")
    ) {
        return "newton_mechanics";
    }

    // Kinematics: projectile, velocity, angle, m/s, time, height, range
    if (
        text.includes("m/s") ||
        text.includes("velocity") ||
        (text.includes("angle") && !text.includes("force")) ||
        text.includes("projectile") ||
        text.includes("thrown") ||
        text.includes("launched")
    ) {
        return "kinematics";
    }

    return "unknown";
};

module.exports = detectDomain;

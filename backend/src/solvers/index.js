const kinematics = require('./kinematics');
const newton = require('./newton');
const energy = require('./energy');
const momentum = require('./momentum');
const circular = require('./circular');

module.exports = {
    kinematics,
    newton_mechanics: newton,
    work_energy: energy,
    momentum,
    circular_motion: circular
};

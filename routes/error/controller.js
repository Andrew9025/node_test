'use strict';

const controller = async function (req, res, next) {
    throw new Error('Oh Oh something\'got broken') // Express will catch this on its own.
}

module.exports = {controller};
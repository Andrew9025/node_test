'use strict';

const controller = async function (req, res, next) {
    res.status(200).send('hello world')
}

module.exports = {controller};
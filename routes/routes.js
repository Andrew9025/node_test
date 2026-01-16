'use strict';
const express = require('express');

const g_middleware = require('../generic_mw');
const s_middleware = require('../specific_mw');
const my_first_get = require('./get/controller');
const my_first_error = require('./error/controller');


const heartBeat = (req, res, next) => {
    console.log('Function IN Service is up and running');
    res.status(200).send('Service is up and running');
}

exports.makeRouter = () => {

    const router = express.Router();

    // use generic middlewares
    router.use(g_middleware.generic_middleware);

    router.get('/', heartBeat);

    router.get('/my_first_get', s_middleware.specific_middleware, my_first_get.controller);
    router.get('/my_first_error', s_middleware.specific_middleware, my_first_error.controller);



    // handling routes not explicitly defined:
    // Express v5 wildcard is *splat
    router.use('/*splat', (req, res, next) => {
        console.log('Request not valid!: ' + req.baseUrl);
        res.status(404).send();
    })


    // custom error handling middleware
    router.use((err, req, res, next) => {
        console.error(err.stack)
        res.status(500).send('Something broke!')
    })

    return router;

}

'use strict';
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const routes  = require('./routes/routes');

const app = express();
const port = 5000;  // port spec is only relevant for local executions

app.use(cors());

// configuring body parser middlewares:
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json({ type: 'application/json' }));

app.use('/', routes.makeRouter());

app.listen(port, async () => {
    console.log(`Application API Lifecycle 2.0 App listening on port ${port}`);
});

module.exports = { app };

const apiV1 = require('./src/routes/v1');
const express = require('express');
const app = express();
const hostConfig = require('./src/config/host');

app.use('/api/v1/ny-times-best-sellers', apiV1);

app.listen(hostConfig.port);
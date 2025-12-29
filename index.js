const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const _path = process.cwd();
const PORT = process.env.PORT || 8000;

require('events').EventEmitter.defaultMaxListeners = 500;

// middlewares FIRST
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// routes
const code = require('./pair');
app.use('/code', code);

app.use('/', async (req, res) => {
  res.sendFile(_path + '/pair.html');
});

app.listen(PORT, () => {
  console.log('🚀 Server running on http://localhost:' + PORT);
});

module.exports = app;

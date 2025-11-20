
var express = require('express');
const app = express();
app.use(express.json())
const login = require('./routes/login');
const tabella =require('./routes/tabella');
const risultati = require('./routes/risultati');
app.use('/login',login);
app.use('/tabella', tabella);
//app.use('risultati',risultati)

app.listen(3000, () => console.log('Server running on port 3000'));

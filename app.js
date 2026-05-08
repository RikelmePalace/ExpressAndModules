require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT;
const HOST = process.env.HOST;

app.get('/', (req, res) => {
  res.send('Hello World My Friend!');
});

app.get('/sobre', (req, res) => {
  res.send('sobre');
});

app.get('/neto', (req, res) => {
  res.send('Idolo pra mim é o Cristiano Ronaldo');
});

app.listen(PORT, () => {
  console.log(`ESCUTANDO NA http://${HOST}:${PORT}`);
});
const express = require('express')
const rotas = require('./routes/rotas');

const app = express()
const port = 3001

app.use(express.json());

app.use('/', rotas);


app.listen(port, () => {
  console.log(`App rodando na porta 3001`)
})
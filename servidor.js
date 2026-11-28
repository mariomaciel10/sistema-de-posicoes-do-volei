
const express = require("express")
const jogadores = require("./posicoes/rotas/jogadores")

const app = express()

app.use(express.json())
app.use("/jogadores", jogadores)

app.listen(3000, () => console.log("Servidor rodando na porta 3000"))

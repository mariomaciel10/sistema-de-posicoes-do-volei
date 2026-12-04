const express = require("express")
const jogadores = require("./posicoes/rotas/router")

const app = express()

app.use(express.json())
app.use("/jogadores", jogadores)

app.listen(3000, () => console.log("http://localhost:3000/jogadores"))

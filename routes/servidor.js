const express = require("express")
const jogadoresRouter = require("./jogadores")

const app = express()

app.use(express.json())
app.use("/jogadores", jogadoresRouter)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})

const repositorio = require("./routes/posicoes/repositorio/repositorio")

async function testar() {

    console.log("CADASTRANDO JOGADOR")
    
    const removido = await repositorio.remover(3)

    console.log("Jogador removido:", removido)

    const jogadores = await repositorio.listar()

    console.log("Lista atualizada:", jogadores)
}

testar()

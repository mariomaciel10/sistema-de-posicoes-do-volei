
const fs = require("fs/promises")
const path = require("path")

const caminho = path.join(__dirname, "jogadores.json")


async function listar() {
    const dados = await fs.readFile(caminho, "utf-8")
    return JSON.parse(dados)
}


async function salvar(jogadores) {
    const dados = JSON.stringify(jogadores, null, 2)
    await fs.writeFile(caminho, dados, "utf-8")
}


async function buscarPorId(id) {
    const jogadores = await listar()

    return jogadores.find(
        jogador => jogador.id === Number(id)
    )
}


async function adicionar(jogador) {
    const jogadores = await listar()

    jogadores.push(jogador)

    await salvar(jogadores)

    return jogador
}


async function atualizar(id, novosDados) {
    const jogadores = await listar()

    const indice = jogadores.findIndex(
        jogador => jogador.id === Number(id)
    )

    if (indice === -1) {
        return null
    }

    jogadores[indice] = {
        ...jogadores[indice],
        ...novosDados
    }

    await salvar(jogadores)

    return jogadores[indice]
}


async function remover(id) {
    const jogadores = await listar()

    const novaLista = jogadores.filter(
        jogador => jogador.id !== Number(id)
    )

    if (novaLista.length === jogadores.length) {
        return false
    }

    await salvar(novaLista)

    return true
}

module.exports = {
    listar,
    salvar,
    buscarPorId,
    adicionar,
    atualizar,
    remover
}

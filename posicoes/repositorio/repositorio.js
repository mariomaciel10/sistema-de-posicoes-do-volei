
const fs = require("fs/promises")
const path = require("path")

const caminho = path.join(__dirname, "jogadores.json")

// Listar jogadores
async function listar() {
    const dados = await fs.readFile(caminho, "utf-8")
    return JSON.parse(dados)
}

// Salvar jogadores
async function salvar(jogadores) {
    await fs.writeFile(caminho, JSON.stringify(jogadores, null, 2))
}

// Buscar jogador por ID
async function buscarPorId(id) {
    const jogadores = await listar()
    return jogadores.find(j => j.id === Number(id))
}

// Adicionar jogador
async function adicionar(jogador) {
    const jogadores = await listar()
    jogadores.push(jogador)
    await salvar(jogadores)
    return jogador
}

// Atualizar jogador
async function atualizar(id, dados) {
    const jogadores = await listar()
    const indice = jogadores.findIndex(j => j.id === Number(id))

    if (indice === -1) return null

    jogadores[indice] = { ...jogadores[indice], ...dados }

    await salvar(jogadores)
    return jogadores[indice]
}

// Remover jogador
async function remover(id) {
    const jogadores = await listar()
    const novaLista = jogadores.filter(j => j.id !== Number(id))

    if (novaLista.length === jogadores.length) return false

    await salvar(novaLista)
    return true
}

module.exports = { listar, salvar, buscarPorId, adicionar, atualizar, remover }

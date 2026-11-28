
const express = require("express")
const repositorio = require("../repositorio/repositorio")

const router = express.Router()

// Listar jogadores
router.get("/", async (req, res) => {
    const jogadores = await repositorio.listar()
    res.json(jogadores)
})

// Cadastrar jogador
router.post("/", async (req, res) => {
    const { nome, posicao } = req.body

    if (!nome || !posicao) {
        return res.status(400).json({ erro: "Dados inválidos" })
    }

    const jogadores = await repositorio.listar()

    const jogador = {
        id: jogadores.length ? Math.max(...jogadores.map(j => j.id)) + 1 : 1,
        nome,
        posicao
    }

    await repositorio.adicionar(jogador)

    res.status(201).json(jogador)
})

// Buscar jogador
router.get("/:id", async (req, res) => {
    const jogador = await repositorio.buscarPorId(req.params.id)

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json(jogador)
})

// Atualizar jogador
router.put("/:id", async (req, res) => {
    const jogador = await repositorio.atualizar(req.params.id, req.body)

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json(jogador)
})

// Remover jogador
router.delete("/:id", async (req, res) => {
    const removido = await repositorio.remover(req.params.id)

    if (!removido) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json({ mensagem: "Jogador removido" })
})

module.exports = router

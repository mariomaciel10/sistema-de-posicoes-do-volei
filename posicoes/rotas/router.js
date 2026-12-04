const express = require("express")
const repositorio = require("../repositorio/repositorio")
const { validarDadosJogador, validarId } = require("../../middlewares/validarJogadores")


const router = express.Router()

router.get("/", async (req, res) => {
    const jogadores = await repositorio.listar()
    res.json(jogadores)
})

router.post("/", validarDadosJogador, async (req, res) => {
    const { nome, posicao } = req.body
    const jogadores = await repositorio.listar()

    const jogador = {
        id: jogadores.length ? Math.max(...jogadores.map(j => j.id)) + 1 : 1,
        nome: nome.trim(),
        posicao
    }

    await repositorio.adicionar(jogador)
    res.status(201).json(jogador)
})

router.get("/:id", validarId, async (req, res) => {
    const jogador = await repositorio.buscarPorId(req.params.id)

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json(jogador)
})

router.put("/:id", validarId, validarDadosJogador, async (req, res) => {
    const jogador = await repositorio.atualizar(req.params.id, req.body)

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json(jogador)
})

router.delete("/:id", validarId, async (req, res) => {
    const removido = await repositorio.remover(req.params.id)

    if (!removido) {
        return res.status(404).json({ erro: "Jogador não encontrado" })
    }

    res.json({ mensagem: "Jogador removido" })
})

module.exports = router

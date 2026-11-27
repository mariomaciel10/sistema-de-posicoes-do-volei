
const express = require("express")
const repositorio = require("./posicoes/repositorio/repositorio")
const router = express.Router()


router.get("/", async (req, res) => {
    try {
        const jogadores = await repositorio.listar()
        res.status(200).json(jogadores)
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao listar jogadores"
        })
    }
})


router.get("/:id", async (req, res) => {
    try {
        const jogador = await repositorio.buscarPorId(req.params.id)

        if (!jogador) {
            return res.status(404).json({
                mensagem: "Jogador não encontrado"
            })
        }

        res.status(200).json(jogador)
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao buscar jogador"
        })
    }
})


router.post("/", async (req, res) => {
    try {
        const { nome, posicao } = req.body

        if (!nome || !posicao) {
            return res.status(400).json({
                mensagem: "Nome e posição são obrigatórios"
            })
        }

        const jogadores = await repositorio.listar()

        const novoJogador = {
            id: jogadores.length > 0
                ? Math.max(...jogadores.map(j => j.id)) + 1
                : 1,
            nome,
            posicao
        }

        await repositorio.adicionar(novoJogador)

        res.status(201).json({
            mensagem: "Jogador cadastrado com sucesso!",
            jogador: novoJogador
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao cadastrar jogador"
        })
    }
})

router.put("/:id", async (req, res) => {
    try {
        const { nome, posicao } = req.body

        if (!nome && !posicao) {
            return res.status(400).json({
                mensagem: "Informe pelo menos um dado para atualizar"
            })
        }

        const jogador = await repositorio.atualizar(
            req.params.id,
            { nome, posicao }
        )

        if (!jogador) {
            return res.status(404).json({
                mensagem: "Jogador não encontrado"
            })
        }

        res.status(200).json({
            mensagem: "Jogador atualizado com sucesso!",
            jogador
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao atualizar jogador"
        })
    }
})


router.delete("/:id", async (req, res) => {
    try {
        const removido = await repositorio.remover(req.params.id)

        if (!removido) {
            return res.status(404).json({
                mensagem: "Jogador não encontrado"
            })
        }

        res.status(200).json({
            mensagem: "Jogador removido com sucesso!"
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao remover jogador"
        })
    }
})

module.exports = router

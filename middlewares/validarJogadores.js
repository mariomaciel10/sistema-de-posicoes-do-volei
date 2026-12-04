const posicoesValidas = ["Levantador", "Oposto", "Ponteiro", "Central", "Líbero"]

function validarDadosJogador(req, res, next) {
    const { nome, posicao } = req.body

    if (!nome || typeof nome !== "string" || !nome.trim()) {
        return res.status(400).json({ erro: "O nome do jogador é obrigatório" })
    }

    if (!posicao || !posicoesValidas.includes(posicao)) {
        return res.status(400).json({ 
            erro: "Posição inválida. Escolha entre: Levantador, Oposto, Ponteiro, Central ou Líbero" 
        })
    }

    next()
}

function validarId(req, res, next) {
    const id = Number(req.params.id)

    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido" })
    }

    next()
}

module.exports = { validarDadosJogador, validarId }

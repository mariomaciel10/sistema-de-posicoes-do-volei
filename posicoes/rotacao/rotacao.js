
const posicoes = [1, 2, 3, 4, 5, 6]

// Mostrar jogadores
function mostrarRotacao(jogadores) {
    console.log("\n===== POSIÇÕES NA QUADRA =====")

    jogadores.forEach((jogador, i) => {
        console.log(`Posição ${posicoes[i]}: ${jogador.nome}`)
    })
}

// Realizar rotação
function rotacionar(jogadores) {
    if (jogadores.length !== 6) {
        console.log("É necessário ter 6 jogadores!")
        return jogadores
    }

    jogadores.push(jogadores.shift())

    console.log("\nRodízio realizado com sucesso!")

    mostrarRotacao(jogadores)

    return jogadores
}

module.exports = { mostrarRotacao, rotacionar }

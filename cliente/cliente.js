
const rotacao = require("../posicoes/rotacao/rotacao")
const readline = require("readline/promises")
const { stdin, stdout } = require("process")

const rl = readline.createInterface({ input: stdin, output: stdout })

const URL = "http://localhost:3000/jogadores"
let jogadoresEmQuadra = []

// Ler informações
async function prompt(pergunta) {
    return rl.question(pergunta)
}

// Fazer requisições ao servidor
async function requisicao(metodo, dados = null) {
    try {
        const resposta = await fetch(URL, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: dados ? JSON.stringify(dados) : undefined
        })

        const resultado = await resposta.json()

        if (!resposta.ok) {
            console.log(resultado.erro || "Erro na requisição")
            return null
        }

        return resultado

    } catch (erro) {
        console.log("Erro ao conectar com o servidor!")
        return null
    }
}

// Cadastrar jogador
async function cadastrar() {
    console.log("\n===== CADASTRAR JOGADOR =====")

    const nome = await prompt("Nome: ")

    const posicoes = {
        1: "Levantador",
        2: "Oposto",
        3: "Ponteiro",
        4: "Central",
        5: "Líbero"
    }

    console.log("\n1 - Levantador\n2 - Oposto\n3 - Ponteiro\n4 - Central\n5 - Líbero")

    const posicao = posicoes[await prompt("Escolha: ")]

    if (!nome.trim() || !posicao) {
        console.log("Dados inválidos!")
        return
    }

    const jogador = await requisicao("POST", { nome, posicao })

    if (jogador) console.log("Jogador cadastrado com sucesso!")
}

// Selecionar jogadores
async function selecionarJogadores() {
    const jogadores = await requisicao("GET")

    if (!jogadores || jogadores.length < 6) {
        console.log("Cadastre pelo menos 6 jogadores!")
        return
    }

    jogadores.forEach(j => console.log(`${j.id} - ${j.nome} (${j.posicao})`))

    jogadoresEmQuadra = []

    for (let i = 1; i <= 6; i++) {
        const id = Number(await prompt(`Jogador da posição ${i}: `))
        const jogador = jogadores.find(j => j.id === id)

        if (!jogador || jogadoresEmQuadra.some(j => j.id === id)) {
            console.log("Jogador inválido ou repetido!")
            jogadoresEmQuadra = []
            return
        }

        jogadoresEmQuadra.push(jogador)
    }

    rotacao.mostrarRotacao(jogadoresEmQuadra)
}

// Realizar rotação
async function realizarRotacao() {
    if (jogadoresEmQuadra.length !== 6) {
        console.log("Selecione os jogadores primeiro!")
        await selecionarJogadores()
        return
    }

    jogadoresEmQuadra = rotacao.rotacionar(jogadoresEmQuadra)
}

// Menu
async function menu() {
    try {
        while (true) {
            console.log("\n===== SISTEMA DE VÔLEI =====")
            console.log("1 - Cadastrar jogador")
            console.log("2 - Selecionar jogadores")
            console.log("3 - Realizar rotação")
            console.log("0 - Sair")

            const opcao = await prompt("Escolha: ")

            switch (opcao) {
                case "1":
                    await cadastrar()
                    break
                case "2":
                    await selecionarJogadores()
                    break
                case "3":
                    await realizarRotacao()
                    break
                case "0":
                    console.log("Encerrando sistema...")
                    return
                default:
                    console.log("Opção inválida!")
            }
        }
    } finally {
        rl.close()
    }
}

menu()

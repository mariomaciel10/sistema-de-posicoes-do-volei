🏐 Sistema de Posições do Vôlei
📌 Sobre o projeto

O Sistema de Posições do Vôlei é um projeto desenvolvido em JavaScript utilizando Node.js e Express, com o objetivo de gerenciar jogadores de vôlei e realizar a rotação dos jogadores em quadra.

O sistema permite cadastrar jogadores, consultar os jogadores cadastrados, selecionar seis jogadores para formar uma equipe e realizar o rodízio de posições.

🎯 Funcionalidades
Cadastro de jogadores com nome e posição.
Listagem dos jogadores cadastrados.
Busca de jogadores pelo ID.
Atualização dos dados dos jogadores.
Remoção de jogadores.
Seleção de seis jogadores para a quadra.
Visualização das posições dos jogadores.
Realização da rotação dos jogadores.
🛠️ Tecnologias utilizadas
JavaScript: linguagem de programação utilizada no projeto.
Node.js: ambiente de execução do JavaScript.
Express: framework utilizado para criar o servidor e gerenciar as rotas.
JSON: utilizado para armazenar os dados dos jogadores.
Readline: utilizado para receber informações do usuário pelo terminal.
📂 Estrutura do projeto
text
sistemas-de-posições-volei/
│
├── servidor.js
│
├── cliente/
│   └── cliente.js
│
├── posicoes/
│   ├── rotas/
│   │   └── jogadores.js
│   │
│   ├── repositorio/
│   │   ├── repositorio.js
│   │   └── jogadores.json
│   │
│   └── rotacao/
│       └── rotacao.js
│
├── package.json
└── README.md

⚙️ Como executar o projeto
1. Clonar o repositório
bash
git clone URL_DO_REPOSITORIO

2. Entrar na pasta do projeto
bash
cd sistemas-de-posições-volei

3. Instalar as dependências
bash
npm install


Caso o Express ainda não esteja instalado:

bash
npm install express

4. Iniciar o servidor

Em um terminal, execute:

bash
node servidor.js


O servidor será iniciado na porta 3000.

5. Iniciar o cliente

Abra outro terminal e execute:

bash
cd cliente
node cliente.js

💻 Menu do sistema

Ao executar o cliente, será apresentado o seguinte menu:

text
===== SISTEMA DE VÔLEI =====

1 - Cadastrar jogador
2 - Selecionar jogadores
3 - Realizar rotação
0 - Sair

Posições disponíveis
Levantador
Oposto
Ponteiro
Central
Líbero
🔄 Funcionamento da rotação

O sistema seleciona seis jogadores e organiza suas posições na quadra.

Ao realizar a rotação, o primeiro jogador da lista passa para o final, enquanto os demais avançam uma posição.

A rotação é uma simulação simplificada do rodízio do vôlei.

🗂️ Organização do código

O projeto foi dividido em módulos para facilitar a organização e a manutenção:

servidor.js: inicia o servidor e conecta as rotas.
cliente.js: apresenta o menu e permite a interação com o usuário.
jogadores.js: contém as rotas para cadastrar, consultar, atualizar e remover jogadores.
repositorio.js: realiza a leitura e gravação dos dados no arquivo JSON.
rotacao.js: organiza os jogadores e realiza a rotação.
jogadores.json: armazena os dados cadastrados.
📚 Objetivo acadêmico

# codigo const 
express = require("express")
const jogadores = require("./posicoes/rotas/jogadores")

const app = express()

app.use(express.json())
app.use("/jogadores", jogadores)

app.listen(3000, () => console.log("Servidor rodando na porta 3000"))

## const express = require("express")
require("express") importa a biblioteca Express.

O Express facilita a criação de servidores e o gerenciamento de requisições HTTP.

const express guarda essa biblioteca em uma variável.

Em resumo: estamos importando a ferramenta que será utilizada para criar nosso servidor.

##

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
Visualização das posições dos jogadore.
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

## const app = express()

serve para criar a aplicação do servidor usando o Express.

Mas atenção: antes dela, você precisa importar o Express
Essa linha importa o módulo Express, permitindo utilizar suas funcionalidades para criar servidores e rotas.

## const rl = readline.createInterface({
    input: stdin,
    output: stdout
})

Essa parte cria uma interface para conversar com o usuário pelo terminal.
- input: stdin: recebe o que o usuário digita.
- output: stdout: mostra as mensagens na tela.
- rl: é a variável que representa essa interface.

  ##const URL = "http://localhost:3000/jogadores"
let jogadoresEmQuadra = []

ssa parte cria uma interface para conversar com o usuário pelo terminal.
- input: stdin: recebe o que o usuário digita.
- output: stdout: mostra as mensagens na tela.
- rl: é a variável que representa essa interface.
Depois definimos:

ssa parte cria uma interface para conversar com o usuário pelo terminal.
- input: stdin: recebe o que o usuário digita.
- output: stdout: mostra as mensagens na tela.
- rl: é a variável que representa essa interface.
Depois definimos:

## qaconst URL = "http://localhost:3000/jogadores"
let jogadoresEmQuadra = []

URL: endereço da API que o cliente utiliza para conversar com o servidor.

jogadoresEmQuadra: começa como um array vazio e depois armazena os seis jogadores selecionados.

# DOCUMENTAÇÃO DO PROJETO
# Sistema de Posições do Vôlei 2.0

## 1. Apresentação do projeto

O Sistema de Posições do Vôlei 2.0 é uma aplicação desenvolvida em JavaScript com o objetivo de facilitar o gerenciamento de jogadores de uma equipe de voleibol, permitindo cadastrar atletas, consultar jogadores, selecionar os seis integrantes que estarão em quadra e realizar a rotação de posições.

O projeto utiliza uma API desenvolvida com Node.js e Express para gerenciar os dados, além de um cliente executado pelo terminal para permitir a interação com o usuário.

## 2. Objetivo geral

Desenvolver um sistema capaz de organizar jogadores de voleibol, facilitando a montagem de equipes e a realização do rodízio de posições durante uma partida.

### Objetivos específicos

- Permitir o cadastro de jogadores.
- Armazenar e consultar informações dos atletas.
- Identificar a posição de cada jogador.
- Selecionar seis jogadores para formar uma equipe.
- Impedir a seleção de jogadores inexistentes ou repetidos.
- Realizar a rotação dos jogadores em quadra.
- Integrar cliente e servidor por meio de requisições HTTP.

## 3. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| JavaScript | Linguagem principal do projeto. |
| Node.js | Ambiente de execução do JavaScript. |
| Express | Criação do servidor e gerenciamento das rotas. |
| Fetch API | Comunicação entre cliente e servidor. |
| Readline/Promises | Recebimento de informações pelo terminal. |
| JSON | Organização e armazenamento dos dados. |
| Bruno | Testes das requisições HTTP. |
| Prompt/Terminal | Interface de interação com o usuário, conforme o módulo utilizado. |

## 4. Estrutura do projeto

O projeto é organizado em diferentes arquivos e pastas para separar as responsabilidades de cada funcionalidade.

Uma organização de referência é:

```text
sistema-de-posicoes-do-volei/
│
├── servidor.js
├── cliente.js
├── package.json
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
└── testes/
```

### Responsabilidade dos arquivos

**servidor.js:** inicializa o servidor Express, configura o recebimento de dados JSON e registra as rotas da aplicação.

**cliente.js:** apresenta o menu principal, recebe informações do usuário, realiza requisições à API e controla a seleção dos jogadores.

**jogadores.js:** concentra as rotas responsáveis pelas operações relacionadas aos jogadores.

**repositorio.js:** gerencia as operações de leitura, cadastro, atualização e exclusão dos registros.

**jogadores.json:** arquivo utilizado para armazenar os dados dos jogadores.

**rotacao.js:** contém as funções responsáveis por organizar os jogadores e realizar a rotação em quadra.

## 5. Funcionamento do sistema

O sistema funciona por meio da comunicação entre duas partes principais: cliente e servidor.

O cliente recebe as informações digitadas pelo usuário e envia requisições HTTP para o servidor.

O servidor recebe essas requisições, executa as operações necessárias e retorna os resultados ao cliente.

O funcionamento geral acontece da seguinte maneira:

1. O usuário inicia o cliente pelo terminal.
2. O sistema apresenta o menu principal.
3. O usuário escolhe uma funcionalidade.
4. O cliente envia uma requisição ao servidor.
5. O servidor processa a solicitação.
6. Os dados são retornados ao cliente.
7. O sistema apresenta o resultado no terminal.

## 6. Funcionalidades principais

### 6.1 Cadastro de jogadores

Permite registrar novos jogadores no sistema.

Durante o cadastro, o usuário informa o nome do atleta e escolhe uma das seguintes posições:

- Levantador;
- Oposto;
- Ponteiro;
- Central;
- Líbero.

O cliente envia os dados utilizando o método POST para a API.

O servidor recebe as informações e encaminha o cadastro ao repositório.

### 6.2 Consulta de jogadores

Permite visualizar os jogadores cadastrados.

O cliente utiliza o método GET para solicitar os registros ao servidor.

Os jogadores são apresentados com suas respectivas informações, incluindo ID, nome e posição.

### 6.3 Seleção dos jogadores

O sistema permite selecionar seis jogadores para formar a equipe que estará em quadra.

Primeiramente, verifica se existem pelo menos seis jogadores cadastrados.

Depois, apresenta a lista de atletas para que o usuário escolha os seis integrantes.

O sistema utiliza validações para impedir:

- Seleção de jogadores inexistentes.
- Seleção repetida do mesmo jogador.
- Formação de uma equipe com menos de seis jogadores.

Os jogadores selecionados são armazenados em um array chamado `jogadoresEmQuadra`.

### 6.4 Rotação dos jogadores

A funcionalidade de rotação organiza os jogadores de acordo com o sistema de rodízio do voleibol.

O cliente utiliza o módulo `rotacao.js`, responsável por executar a lógica de movimentação dos jogadores.

A rotação é realizada a partir dos seis jogadores selecionados.

O sistema também verifica se a equipe foi selecionada antes de permitir a realização do rodízio.

## 7. Organização do código do cliente

O arquivo `cliente.js` concentra a interação com o usuário.

Suas principais funções são:

| Função | Responsabilidade |
|---|---|
| `prompt()` | Receber informações digitadas pelo usuário. |
| `requisicao()` | Realizar a comunicação com o servidor. |
| `cadastrar()` | Cadastrar um novo jogador. |
| `selecionarJogadores()` | Selecionar os seis jogadores da equipe. |
| `realizarRotacao()` | Executar a rotação dos jogadores. |
| `menu()` | Controlar as opções disponíveis no sistema. |

### Conceitos de programação utilizados

**Funções:** dividem o código em partes menores e organizadas.

**Arrays:** armazenam os jogadores selecionados.

**Objetos:** representam informações dos jogadores e as opções de posições.

**Estruturas condicionais:** verificam informações e validam escolhas.

**Estruturas de repetição:** permitem apresentar listas e repetir operações.

**Async/Await:** permitem trabalhar com operações assíncronas.

**Try/Catch:** permitem tratar erros durante as requisições.

**Métodos de array:** `find()`, `some()`, `forEach()` e `push()` auxiliam na manipulação dos jogadores.

## 8. Comunicação com a API

A comunicação entre cliente e servidor é realizada utilizando requisições HTTP.

Os principais métodos utilizados no projeto são:

| Método | Finalidade |
|---|---|
| GET | Consultar jogadores cadastrados. |
| POST | Cadastrar novos jogadores. |
| PUT | Atualizar informações de jogadores. |
| DELETE | Excluir jogadores. |

O cliente utiliza a função `fetch()` para enviar as requisições.

Os dados são enviados e recebidos no formato JSON.

### Exemplo de endereço da API

```text
http://localhost:3000/jogadores
```

O servidor precisa estar em execução para que o cliente consiga realizar as operações.

## 9. Testes com Bruno

O Bruno é utilizado para testar as rotas da API sem depender da interface do cliente.

Com ele, é possível verificar se o servidor está recebendo e processando corretamente as requisições.

Os principais testes são:

- GET: verificar se os jogadores são apresentados.
- POST: verificar se um jogador pode ser cadastrado.
- PUT: verificar se as informações podem ser atualizadas.
- DELETE: verificar se um jogador pode ser removido.

Esses testes ajudam a identificar problemas nas rotas e no funcionamento da API.

## 10. Validações e tratamento de erros

O sistema possui verificações para evitar operações inválidas.

Entre elas:

- Verificar se existem jogadores suficientes para montar a equipe.
- Impedir a seleção de jogadores repetidos.
- Verificar se o jogador informado existe.
- Validar o nome e a posição durante o cadastro.
- Identificar problemas de comunicação com o servidor.
- Informar quando uma requisição não é concluída corretamente.

O tratamento de erros torna o sistema mais organizado e facilita a identificação de problemas durante sua utilização.

## 11. Como executar o projeto

Para executar o sistema, é necessário ter o Node.js instalado e acessar a pasta do projeto pelo terminal.

### Etapa 1 – Instalar as dependências

```bash
npm install
```

### Etapa 2 – Iniciar o servidor

```bash
node servidor.js
```

O servidor deverá apresentar uma mensagem indicando que está funcionando na porta 3000.

### Etapa 3 – Executar o cliente

Em outro terminal, execute:

```bash
node cliente.js
```

### Etapa 4 – Utilizar o sistema

Após iniciar o cliente, o menu principal será apresentado.

```text
===== SISTEMA DE VÔLEI =====

1 - Cadastrar jogador
2 - Selecionar jogadores
3 - Realizar rotação
0 - Sair

Escolha:
```

O usuário poderá escolher a operação desejada e acompanhar os resultados pelo terminal.

## 12. Importância do projeto

O desenvolvimento do Sistema de Posições do Vôlei 2.0 permite aplicar conhecimentos de programação em uma situação prática.

O projeto trabalha conceitos importantes, como organização de arquivos, criação de APIs, manipulação de dados, persistência em JSON, comunicação entre cliente e servidor e utilização de funções assíncronas.

Além disso, demonstra como diferentes módulos podem trabalhar juntos para formar uma aplicação organizada e funcional.

## 13. Considerações finais

O Sistema de Posições do Vôlei 2.0 busca facilitar a organização de equipes de voleibol por meio de funcionalidades de cadastro, consulta, seleção e rotação de jogadores.

Durante seu desenvolvimento, foram aplicados conhecimentos de JavaScript, Node.js, Express, APIs, JSON e programação assíncrona.

A separação entre cliente, servidor, repositório e módulo de rotação contribui para uma melhor organização do código e facilita futuras melhorias.

O projeto também permite ampliar os conhecimentos sobre desenvolvimento Back-end, integração de sistemas e construção de aplicações utilizando diferentes módulos.

---

**Projeto:** Sistema de Posições do Vôlei 2.0

**Linguagem:** JavaScript

**Ambiente:** Node.js

**Servidor:** Express

**Testes de API:** Bruno

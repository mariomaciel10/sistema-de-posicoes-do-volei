# 🏐 Sistema de Posições do Vôlei 2.0

## 1. Sobre o projeto

O **Sistema de Posições do Vôlei 2.0** é um projeto desenvolvido em JavaScript utilizando Node.js e Express. Seu objetivo é organizar e gerenciar informações dos jogadores de uma equipe de vôlei, permitindo cadastrar, consultar, atualizar e excluir jogadores.

Nesta versão, o projeto utiliza uma API REST para realizar operações com os dados, além de um sistema de persistência em arquivo JSON, que permite armazenar as informações mesmo depois que o servidor é encerrado.

O projeto também utiliza a extensão **Bruno** para testar as requisições HTTP e verificar o funcionamento das rotas da API.

## 2. Tecnologias utilizadas

- **JavaScript:** linguagem utilizada no desenvolvimento.
- **Node.js:** ambiente que permite executar JavaScript fora do navegador.
- **Express:** framework utilizado para criar o servidor e as rotas da API.
- **FS (File System):** módulo utilizado para ler e escrever arquivos.
- **Path:** módulo utilizado para trabalhar com caminhos de arquivos e diretórios.
- **JSON:** formato utilizado para armazenar os dados dos jogadores.
- **Bruno:** ferramenta utilizada para testar requisições HTTP.

## 3. Estrutura do projeto

A organização dos arquivos é feita da seguinte maneira:

```text
sistemas-de-posicoes-volei.2.5/
│
├── posicoes/
│   └── repositorio/
│       ├── repositorio.js
│       └── jogadores.json
│
├── jogadores.js
├── servidor.js
├── teste.js
└── package.json
```

### Responsabilidade de cada arquivo

| Arquivo | Responsabilidade |
|---|---|
| `servidor.js` | Inicializa o servidor Express. |
| `jogadores.js` | Define as rotas e operações da API. |
| `repositorio.js` | Gerencia a leitura, gravação, atualização e exclusão dos dados. |
| `jogadores.json` | Armazena os jogadores cadastrados. |
| `teste.js` | Executa testes das funções do repositório. |
| `package.json` | Armazena as informações e dependências do projeto. |

---

# 4. Funcionamento do servidor — servidor.js

O arquivo `servidor.js` é responsável por iniciar a aplicação e disponibilizar a API para receber requisições.

### Código

```javascript
const express = require("express")
const jogadoresRouter = require("./jogadores")

const app = express()

app.use(express.json())

app.use("/jogadores", jogadoresRouter)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})
```

### Explicação das linhas

**1. Importação do Express**

```javascript
const express = require("express")
```

Importa o Express, framework utilizado para criar o servidor e organizar as rotas da aplicação.

**2. Importação das rotas**

```javascript
const jogadoresRouter = require("./jogadores")
```

Importa o arquivo `jogadores.js`, que contém todas as rotas responsáveis pelo gerenciamento dos jogadores.

**3. Criação da aplicação**

```javascript
const app = express()
```

Cria uma instância do Express. A variável `app` representa o servidor da aplicação.

**4. Configuração do JSON**

```javascript
app.use(express.json())
```

Permite que o servidor receba e interprete dados enviados no formato JSON no corpo das requisições.

**5. Conexão das rotas**

```javascript
app.use("/jogadores", jogadoresRouter)
```

Define o endereço principal das rotas dos jogadores. Todas as rotas importadas serão acessadas através de `/jogadores`.

**6. Inicialização do servidor**

```javascript
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})
```

Faz o servidor começar a funcionar na porta 3000. Quando ele é iniciado, uma mensagem é exibida no terminal.

---

# 5. Funcionamento das rotas — jogadores.js

O arquivo `jogadores.js` é responsável por receber as requisições HTTP e executar as operações solicitadas pelo usuário.

Ele utiliza os métodos GET, POST, PUT e DELETE, que representam as principais operações do CRUD.

### Importações e configuração

```javascript
const express = require("express")
const repositorio = require("./posicoes/repositorio/repositorio")
const router = express.Router()
```

**Explicação:**

- `express`: importa o framework Express.
- `repositorio`: importa as funções responsáveis por manipular os dados dos jogadores.
- `express.Router()`: cria um roteador para organizar as rotas em um arquivo separado.

## 5.1 GET — Listar todos os jogadores

```javascript
router.get("/", async (req, res) => {
    try {
        const jogadores = await repositorio.listar()
        res.status(200).json(jogadores)
    } catch (erro)

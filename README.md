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
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao listar jogadores"
        })
    }
})
```

**Como funciona:**

1. `router.get("/")` cria uma rota GET para consultar os jogadores.
2. `async` permite utilizar operações assíncronas.
3. `req` representa a requisição recebida.
4. `res` representa a resposta enviada pelo servidor.
5. `try` executa o código que pode apresentar erros.
6. `await repositorio.listar()` chama a função que busca os jogadores no arquivo JSON.
7. `res.status(200).json(jogadores)` retorna os dados encontrados com o código HTTP 200.
8. `catch` captura possíveis erros durante a execução.
9. `res.status(500)` informa que ocorreu um erro interno no servidor.

**Objetivo:** apresentar todos os jogadores cadastrados.

## 5.2 GET — Buscar jogador por ID

```javascript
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
```

**Como funciona:**

1. `/:id` representa um parâmetro variável na URL.
2. `req.params.id` captura o ID informado na requisição.
3. `repositorio.buscarPorId()` procura o jogador correspondente.
4. `if (!jogador)` verifica se o jogador não foi encontrado.
5. `return` encerra a execução da rota após enviar a resposta de erro.
6. `res.status(404)` informa que o registro não foi encontrado.
7. Caso exista, o jogador é retornado com status 200.

**Objetivo:** localizar um jogador específico através de seu identificador.

Exemplo:

`GET http://localhost:3000/jogadores/1`

## 5.3 POST — Cadastrar jogador

```javascript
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
```

**Como funciona:**

1. `router.post("/")` cria uma rota para cadastrar jogadores.
2. `req.body` recebe os dados enviados no corpo da requisição.
3. `{ nome, posicao }` utiliza desestruturação para extrair as informações.
4. `if (!nome || !posicao)` verifica se os campos obrigatórios foram preenchidos.
5. `res.status(400)` retorna erro quando faltam informações.
6. `repositorio.listar()` consulta os jogadores já cadastrados.
7. `jogadores.length` verifica a quantidade de registros.
8. `Math.max(...jogadores.map(j => j.id)) + 1` encontra o maior ID existente e acrescenta 1, gerando um novo identificador.
9. Se a lista estiver vazia, o primeiro ID será 1.
10. `novoJogador` cria o objeto que representa o novo jogador.
11. `repositorio.adicionar()` salva o novo registro no arquivo JSON.
12. `res.status(201)` informa que o cadastro foi realizado com sucesso.

**Objetivo:** permitir que novos jogadores sejam adicionados ao sistema.

Exemplo de dados enviados:

```json
{
    "nome": "Lucas Oliveira",
    "posicao": "Levantador"
}
```

## 5.4 PUT — Atualizar jogador

```javascript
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
```

**Como funciona:**

1. `router.put("/:id")` cria uma rota para atualizar um jogador específico.
2. `req.params.id` identifica qual jogador será atualizado.
3. `req.body` recebe os novos dados.
4. `if (!nome && !posicao)` verifica se pelo menos um campo foi informado.
5. `repositorio.atualizar()` procura o jogador e realiza a atualização.
6. Se o jogador não existir, a rota retorna status 404.
7. Se a atualização funcionar, retorna status 200 e os dados atualizados.

**Objetivo:** modificar as informações de um jogador já cadastrado.

Exemplo:

```json
{
    "nome": "Lucas Oliveira Atualizado",
    "posicao": "Oposto"
}
```

## 5.5 DELETE — Remover jogador

```javascript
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
```

**Como funciona:**

1. `router.delete("/:id")` cria uma rota para excluir um jogador.
2. `req.params.id` recebe o identificador do jogador que será removido.
3. `repositorio.remover()` executa a operação de exclusão.
4. A variável `removido` recebe o resultado da operação.
5. `if (!removido)` verifica se nenhum jogador foi removido.
6. Caso não exista o ID informado, retorna status 404.
7. Se a exclusão funcionar, retorna status 200 com uma mensagem de confirmação.

**Objetivo:** excluir jogadores cadastrados no sistema.

## 5.6 Exportação das rotas

```javascript
module.exports = router
```

Essa linha exporta o roteador para que ele possa ser importado pelo arquivo `servidor.js`.

---

# 6. Funcionamento do repositório — repositorio.js

O repositório é responsável por realizar a comunicação entre a API e o arquivo JSON.

Ele concentra as funções responsáveis pela manipulação dos dados, evitando que todas as operações precisem ser escritas diretamente nas rotas.

### Importações e caminho do arquivo

```javascript
const fs = require("fs/promises")
const path = require("path")

const caminho = path.join(__dirname, "jogadores.json")
```

**Explicação:**

- `fs/promises`: permite realizar operações com arquivos utilizando Promises e `async/await`.
- `path`: disponibiliza funções para trabalhar com caminhos de diretórios e arquivos.
- `path.join()`: combina os caminhos informados.
- `__dirname`: representa o diretório onde o arquivo `repositorio.js` está localizado.
- `caminho`: guarda o caminho completo do arquivo `jogadores.json`.

## 6.1 Função listar()

```javascript
async function listar() {
    const dados = await fs.readFile(caminho, "utf-8")
    return JSON.parse(dados)
}
```

**Explicação:**

- `async function listar()` cria uma função assíncrona.
- `fs.readFile()` realiza a leitura do arquivo JSON.
- `caminho` indica qual arquivo será lido.
- `"utf-8"` define a codificação do texto.
- `JSON.parse()` transforma o texto JSON em um array de objetos JavaScript.
- `return` devolve a lista de jogadores.

**Objetivo:** consultar todos os registros armazenados.

## 6.2 Função salvar()

```javascript
async function salvar(jogadores) {
    const dados = JSON.stringify(jogadores, null, 2)
    await fs.writeFile(caminho, dados, "utf-8")
}
```

**Explicação:**

- Recebe a lista de jogadores como parâmetro.
- `JSON.stringify()` transforma os objetos JavaScript em texto JSON.
- O primeiro argumento representa os dados.
- `null` indica que não será utilizado um substituidor de propriedades.
- `2` define a indentação de dois espaços para facilitar a leitura.
- `fs.writeFile()` grava os dados no arquivo.
- `await` espera a gravação terminar.

**Objetivo:** salvar as alterações no arquivo `jogadores.json`.

## 6.3 Função buscarPorId()

```javascript
async function buscarPorId(id) {
    const jogadores = await listar()

    return jogadores.find(
        jogador => jogador.id === Number(id)
    )
}
```

**Explicação:**

- Recebe um ID como parâmetro.
- `listar()` busca todos os jogadores.
- `find()` procura o primeiro elemento que atende à condição.
- `jogador.id` acessa o identificador de cada jogador.
- `Number(id)` converte o ID recebido para número.
- `===` compara os valores e seus tipos.

**Objetivo:** localizar um jogador pelo seu ID.

## 6.4 Função adicionar()

```javascript
async function adicionar(jogador) {
    const jogadores = await listar()

    jogadores.push(jogador)

    await salvar(jogadores)

    return jogador
}
```

**Explicação:**

- Recebe um objeto contendo os dados do novo jogador.
- `listar()` recupera os registros existentes.
- `push()` adiciona o novo jogador ao final do array.
- `salvar()` grava a lista atualizada no JSON.
- `return jogador` devolve o registro adicionado.

**Objetivo:** cadastrar e armazenar um novo jogador.

## 6.5 Função atualizar()

```javascript
async function atualizar(id, novosDados) {
    const jogadores = await listar()

    const indice = jogadores.findIndex(
        jogador => jogador.id === Number(id)
    )

    if (indice === -1) {
        return null
    }

    jogadores[indice] = {
        ...jogadores[indice],
        ...novosDados
    }

    await salvar(jogadores)

    return jogadores[indice]
}
```

**Explicação:**

- Recebe o ID do jogador e os novos dados.
- `listar()` recupera os registros.
- `findIndex()` procura a posição do jogador dentro do array.
- Se o resultado for `-1`, significa que o jogador não foi encontrado.
- `return null` indica que não existe registro correspondente.
- `jogadores[indice]` acessa o jogador encontrado.
- `...` é o operador spread, utilizado para copiar propriedades de objetos.
- `...jogadores[indice]` mantém os dados anteriores.
- `...novosDados` aplica as informações recebidas.
- `salvar()` grava a lista atualizada.
- `return jogadores[indice]` devolve o jogador modificado.

**Objetivo:** atualizar os dados de um jogador sem substituir todo o registro.

## 6.6 Função remover()

```javascript
async function remover(id) {
    const jogadores = await listar()

    const novaLista = jogadores.filter(
        jogador => jogador.id !== Number(id)
    )

    if (novaLista.length === jogadores.length) {
        return false
    }

    await salvar(novaLista)

    return true
}
```

**Explicação:**

- Recebe o ID do jogador que será removido.
- `listar()` recupera todos os jogadores.
- `filter()` cria um novo array mantendo somente os jogadores que não possuem o ID informado.
- `!==` significa diferente em valor ou tipo.
- `novaLista.length` verifica o tamanho da lista depois da filtragem.
- Se o tamanho não mudar, nenhum jogador foi encontrado para remoção.
- `return false` indica que a exclusão não aconteceu.
- `salvar()` grava a nova lista no JSON.
- `return true` confirma que o jogador foi removido.

**Objetivo:** excluir um jogador e atualizar o arquivo de armazenamento.

## 6.7 Exportação das funções

```javascript
module.exports = {
    listar,
    salvar,
    buscarPorId,
    adicionar,
    atualizar,
    remover
}
```

Essa estrutura exporta todas as funções do repositório para que possam ser utilizadas em outros arquivos, principalmente em `jogadores.js`.

---

# 7. Arquivo jogadores.json

O arquivo `jogadores.json` funciona como o armazenamento dos dados da aplicação.

Ele guarda as informações dos jogadores em uma estrutura de array de objetos.

### Exemplo:

```json
[
    {
        "id": 1,
        "nome": "Lucas Oliveira",
        "posicao": "Levantador"
    },
    {
        "id": 2,
        "nome": "Pedro Henrique",
        "posicao": "Oposto"
    }
]
```

### Significado dos campos

- `id`: identificador único utilizado para localizar cada jogador.
- `nome`: nome do jogador.
- `posicao`: posição que o jogador ocupa na equipe.

Quando um jogador é cadastrado, atualizado ou removido, o repositório modifica esse arquivo.

Dessa forma, os dados continuam armazenados mesmo após o encerramento do servidor.

---

# 8. O que é CRUD?

CRUD é um conjunto de quatro operações fundamentais utilizadas para manipular dados em um sistema.

| Operação | Método HTTP | Função |
|---|---|---|
| Create | POST | Criar novos jogadores. |
| Read | GET | Consultar jogadores. |
| Update | PUT | Atualizar informações. |
| Delete | DELETE | Excluir jogadores. |

No projeto, essas operações são realizadas através das rotas da API e executadas pelo repositório.

# 9. Códigos de resposta HTTP

A API utiliza códigos HTTP para informar o resultado de cada requisição.

| Código | Significado | Quando é utilizado |
|---|---|---|
| 200 | OK | Operação realizada com sucesso. |
| 201 | Created | Jogador cadastrado. |
| 400 | Bad Request | Dados obrigatórios não informados. |
| 404 | Not Found | Jogador não encontrado. |
| 500 | Internal Server Error | Erro interno durante a operação. |

Esses códigos ajudam a identificar se uma requisição foi executada corretamente ou se ocorreu algum problema.

# 10. Testes utilizando Bruno

O Bruno é utilizado para testar as rotas da API sem precisar criar uma interface visual.

Com ele, é possível enviar requisições HTTP e verificar as respostas do servidor.

### Requisições disponíveis

| Método | URL | Descrição |
|---|---|---|
| GET | `http://localhost:3000/jogadores` | Lista todos os jogadores. |
| GET | `http://localhost:3000/jogadores/1` | Busca o jogador de ID 1. |
| POST | `http://localhost:3000/jogadores` | Cadastra um novo jogador. |
| PUT | `http://localhost:3000/jogadores/1` | Atualiza o jogador de ID 1. |
| DELETE | `http://localhost:3000/jogadores/1` | Remove o jogador de ID 1. |

### Exemplo de cadastro no Bruno

Método: POST

Body → JSON:

```json
{
    "nome": "Lucas Oliveira",
    "posicao": "Levantador"
}
```

A resposta esperada é o código 201, acompanhado de uma mensagem de sucesso e dos dados do jogador cadastrado.

# 11. Conceitos de JavaScript utilizados

Durante o desenvolvimento, foram utilizados vários conceitos importantes:

| Conceito | Aplicação no projeto |
|---|---|
| `const` | Declarar variáveis que não serão reatribuídas. |
| `require()` | Importar módulos e arquivos. |
| `module.exports` | Exportar funções e rotas. |
| Funções | Organizar as operações do sistema. |
| `async/await` | Trabalhar com operações assíncronas. |
| `try/catch` | Tratar erros durante a execução. |
| `if` | Criar condições e validações. |
| `return` | Retornar valores e encerrar a execução de uma função. |
| `map()` | Percorrer os jogadores e obter seus IDs. |
| `find()` | Encontrar um jogador. |
| `findIndex()` | Encontrar a posição de um jogador no array. |
| `filter()` | Criar uma lista sem determinado jogador. |
| `push()` | Adicionar um jogador ao array. |
| Spread (`...`) | Copiar e combinar propriedades de objetos. |
| `JSON.parse()` | Converter texto JSON em objetos JavaScript. |
| `JSON.stringify()` | Converter objetos JavaScript em texto JSON. |

# 12. Conclusão

O desenvolvimento do Sistema de Posições do Vôlei 2.0 permitiu aplicar conceitos de programação orientada a objetos, desenvolvimento de APIs, organização de arquivos, manipulação de dados e tratamento de erros.

A utilização do Express possibilitou criar uma API organizada por rotas, enquanto o repositório centralizou as operações de manipulação dos jogadores. O arquivo JSON foi utilizado para garantir a persistência dos dados, e o Bruno permitiu testar o funcionamento das requisições.

Com essa estrutura, o projeto possui uma base organizada e preparada para receber novas funcionalidades, como validação de posições, gerenciamento de equipes e implementação do rodízio do vôlei.

# 13. Como executar e testar o projeto

Esta seção apresenta o procedimento para iniciar o servidor e testar todas as funcionalidades da API utilizando o Bruno.

## 13.1. Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js: ambiente para executar o JavaScript.
- Visual Studio Code: editor utilizado para desenvolver o projeto.
- Bruno: ferramenta para testar requisições HTTP.

Também é necessário ter as dependências do projeto instaladas.

## 13.2. Instalação das dependências

Abra o terminal do Visual Studio Code na pasta principal do projeto.

Execute:

```bash
npm install
```

Esse comando instala as dependências registradas no arquivo `package.json`.

Caso o Express ainda não esteja instalado, execute:

```bash
npm install express
```

## 13.3. Inicializando o servidor

Com as dependências instaladas, execute no terminal:

```bash
node servidor.js
```

Se tudo estiver correto, aparecerá a seguinte mensagem:

```text
Servidor rodando na porta 3000
```

Isso significa que o servidor está funcionando e pronto para receber requisições.

**Importante:** mantenha o terminal aberto enquanto estiver testando a API.

## 13.4. Configurando o Bruno

Abra o Bruno e crie uma coleção para organizar as requisições do projeto.

Crie as seguintes requisições:

1. Listar jogadores.
2. Buscar jogador por ID.
3. Cadastrar jogador.
4. Atualizar jogador.
5. Remover jogador.

Todas as requisições utilizarão o endereço principal:

```text
http://localhost:3000/jogadores
```

---

# 14. Testando as rotas da API

## 14.1. Teste GET — Listar jogadores

**Objetivo:** verificar se a API consegue consultar todos os jogadores armazenados no arquivo `jogadores.json`.

**Configuração no Bruno:**

- Método: GET
- URL: `http://localhost:3000/jogadores`

Não é necessário enviar Body.

**Resultado esperado:**

Status HTTP: `200 OK`

Exemplo de resposta:

```json
[
    {
        "id": 1,
        "nome": "Lucas Oliveira",
        "posicao": "Levantador"
    },
    {
        "id": 2,
        "nome": "Pedro Henrique",
        "posicao": "Oposto"
    }
]
```

**O que verificar:**

- Se a requisição foi executada sem erros.
- Se os jogadores cadastrados aparecem na resposta.
- Se os dados correspondem ao conteúdo do arquivo JSON.

## 14.2. Teste GET — Buscar jogador por ID

**Objetivo:** verificar se a API consegue encontrar um jogador específico utilizando seu identificador.

**Configuração no Bruno:**

- Método: GET
- URL: `http://localhost:3000/jogadores/1`

O número `1` representa o ID do jogador que será consultado.

**Resultado esperado:**

Status HTTP: `200 OK`

```json
{
    "id": 1,
    "nome": "Lucas Oliveira",
    "posicao": "Levantador"
}
```

**Teste adicional:**

Informe um ID que não exista:

```text
GET http://localhost:3000/jogadores/999
```

Resultado esperado:

Status HTTP: `404 Not Found`

```json
{
    "mensagem": "Jogador não encontrado"
}
```

**O que verificar:**

- Se a API encontra o jogador pelo ID.
- Se retorna os dados corretos.
- Se apresenta uma mensagem quando o jogador não existe.

## 14.3. Teste POST — Cadastrar jogador

**Objetivo:** verificar se a API consegue cadastrar um novo jogador e salvar suas informações no arquivo JSON.

**Configuração no Bruno:**

- Método: POST
- URL: `http://localhost:3000/jogadores`
- Body: JSON

**Dados enviados:**

```json
{
    "nome": "Gabriel Santos",
    "posicao": "Ponteiro"
}
```

**Resultado esperado:**

Status HTTP: `201 Created`

```json
{
    "mensagem": "Jogador cadastrado com sucesso!",
    "jogador": {
        "id": 3,
        "nome": "Gabriel Santos",
        "posicao": "Ponteiro"
    }
}
```

O ID será definido automaticamente pelo sistema, considerando os IDs existentes.

**Teste de validação:**

Tente cadastrar um jogador sem informar a posição:

```json
{
    "nome": "Gabriel Santos"
}
```

Resultado esperado:

Status HTTP: `400 Bad Request`

```json
{
    "mensagem": "Nome e posição são obrigatórios"
}
```

**O que verificar:**

- Se o jogador foi cadastrado.
- Se o ID foi gerado automaticamente.
- Se os dados foram adicionados ao `jogadores.json`.
- Se o sistema impede o cadastro sem nome ou posição.

## 14.4. Teste PUT — Atualizar jogador

**Objetivo:** verificar se a API consegue modificar as informações de um jogador já cadastrado.

**Configuração no Bruno:**

- Método: PUT
- URL: `http://localhost:3000/jogadores/1`
- Body: JSON

**Dados enviados:**

```json
{
    "nome": "Gabriel Santos Atualizado",
    "posicao": "Oposto"
}
```

**Resultado esperado:**

Status HTTP: `200 OK`

```json
{
    "mensagem": "Jogador atualizado com sucesso!",
    "jogador": {
        "id": 1,
        "nome": "Gabriel Santos Atualizado",
        "posicao": "Oposto"
    }
}
```

**Teste de validação:**

Envie um objeto vazio:

```json
{}
```

Resultado esperado:

Status HTTP: `400 Bad Request`

```json
{
    "mensagem": "Informe pelo menos um dado para atualizar"
}
```

**O que verificar:**

- Se o jogador correto foi atualizado.
- Se o ID permaneceu o mesmo.
- Se as informações foram modificadas no arquivo JSON.
- Se o sistema identifica jogadores inexistentes.

## 14.5. Teste DELETE — Remover jogador

**Objetivo:** verificar se a API consegue excluir um jogador cadastrado.

**Configuração no Bruno:**

- Método: DELETE
- URL: `http://localhost:3000/jogadores/1`

Não é necessário enviar Body.

**Resultado esperado:**

Status HTTP: `200 OK`

```json
{
    "mensagem": "Jogador removido com sucesso!"
}
```

**Teste adicional:**

Tente remover novamente o mesmo ID:

```text
DELETE http://localhost:3000/jogadores/1
```

Resultado esperado:

Status HTTP: `404 Not Found`

```json
{
    "mensagem": "Jogador não encontrado"
}
```

**O que verificar:**

- Se o jogador foi removido.
- Se ele desapareceu do arquivo `jogadores.json`.
- Se a API retorna erro ao tentar remover um jogador inexistente.

---

# 15. Verificando a persistência dos dados

A persistência é a capacidade de manter os dados armazenados mesmo depois que o servidor é encerrado.

Para verificar esse funcionamento:

1. Cadastre um jogador utilizando POST.
2. Abra o arquivo `jogadores.json`.
3. Confira se o novo jogador aparece no arquivo.
4. Encerre o servidor pressionando `Ctrl + C` no terminal.
5. Inicie novamente com `node servidor.js`.
6. Execute um GET no Bruno.

Se o jogador continuar aparecendo, significa que os dados foram armazenados corretamente e não dependem apenas da memória do servidor.

Também é possível verificar se as operações PUT e DELETE modificam o arquivo JSON.

# 16. Testes de erros e validações

Além de testar as operações principais, é importante verificar como a API se comporta diante de informações inválidas.

| Teste | Resultado esperado |
|---|---|
| Listar jogadores existentes | 200 |
| Buscar ID existente | 200 |
| Buscar ID inexistente | 404 |
| Cadastrar sem nome | 400 |
| Cadastrar sem posição | 400 |
| Atualizar sem informar dados | 400 |
| Atualizar ID inexistente | 404 |
| Remover ID inexistente | 404 |

Esses testes ajudam a verificar se a API consegue tratar situações inesperadas e fornecer respostas adequadas.

# 17. Checklist final de testes

Antes de considerar a API testada, confira os seguintes itens:

- [ ] O servidor inicia corretamente.
- [ ] O GET lista todos os jogadores.
- [ ] O GET por ID encontra um jogador.
- [ ] O GET retorna 404 para ID inexistente.
- [ ] O POST cadastra um jogador.
- [ ] O POST impede cadastro sem nome ou posição.
- [ ] O PUT atualiza os dados de um jogador.
- [ ] O PUT impede atualização sem informações.
- [ ] O DELETE remove um jogador.
- [ ] O DELETE retorna 404 para jogador inexistente.
- [ ] Os dados são salvos no arquivo `jogadores.json`.
- [ ] Os dados continuam disponíveis depois de reiniciar o servidor.

# 18. Conclusão dos testes

Os testes realizados com o Bruno permitem verificar o funcionamento das rotas da API e a comunicação entre o servidor Express, o repositório e o arquivo JSON.

Através das requisições GET, POST, PUT e DELETE, é possível confirmar se o sistema consegue consultar, cadastrar, atualizar e remover jogadores.

A verificação do arquivo `jogadores.json` também permite confirmar a persistência dos dados, garantindo que as alterações realizadas sejam armazenadas.

Dessa forma, os testes ajudam a identificar erros, validar as funcionalidades e garantir que a estrutura principal do sistema esteja funcionando corretamente.

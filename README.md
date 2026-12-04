# Combinador de Roupas

Aplicação web para organizar um guarda-roupa virtual, permitindo cadastrar, visualizar, editar, pesquisar e excluir peças de roupa. O sistema também permite organizar as peças por categorias e controlar sua disponibilidade.

## Integrantes

- Isabelle
- Rebeca

## Sobre o projeto

O Combinador de Roupas surgiu da ideia de facilitar a organização das peças de vestuário e ajudar o usuário a visualizar tudo o que possui em seu guarda-roupa.

A aplicação permite cadastrar diferentes tipos de peças, como blusas, calças, agasalhos, calçados e acessórios. Cada roupa pode ter informações como nome, categoria, tipo, cor, estampa, descrição e imagem.

Além do cadastro e da organização das peças, o sistema permite pesquisar roupas, editar informações, excluir registros e indicar quando uma peça está indisponível, informando o motivo.

## Funcionalidades

- Cadastrar peças de roupa.
- Visualizar todas as peças cadastradas.
- Organizar as roupas por categorias.
- Pesquisar peças pelo nome.
- Editar informações de uma peça.
- Excluir peças cadastradas.
- Marcar peças como indisponíveis, informando o motivo.
- Restaurar a disponibilidade de uma peça.
- Visualizar peças arquivadas ou indisponíveis.

## Tecnologias utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend
- Node.js
- Express
- Prisma ORM
- Zod
- MongoDB Atlas

### Testes
- Vitest
- React Testing Library
- jest-dom

## Estrutura do projeto

O projeto está dividido em duas partes principais:

- `Frontend`: responsável pela interface e interação com o usuário.
- `Backend`: responsável pela API, validação dos dados e comunicação com o banco de dados.

## API

O frontend utiliza a API desenvolvida no projeto de PTAS3.

**URL base:** `http://localhost:3000/api/v1`

### Rotas disponíveis

| Método | Rota | Descrição |
|---|---|---|
| GET | `/roupas` | Lista todas as roupas |
| GET | `/roupas/:id` | Busca uma roupa pelo ID |
| POST | `/roupas` | Cadastra uma nova roupa |
| PUT | `/roupas/:id` | Atualiza uma roupa |
| PATCH | `/roupas/:id` | Atualiza parcialmente uma roupa |
| DELETE | `/roupas/:id` | Exclui uma roupa |

### Campos de uma roupa

| Campo | Descrição |
|---|---|
| `nome` | Nome da peça |
| `categoria` | Categoria da roupa |
| `tipo` | Tipo da peça |
| `cor` | Cor predominante |
| `estampa` | Estampa da peça, com padrão "Lisa" |
| `descricao` | Descrição adicional |
| `imagemUrl` | Endereço da imagem |
| `indisponivel` | Indica se a peça está indisponível |
| `motivoIndisponibilidade` | Motivo da indisponibilidade |

### Exemplo de documento JSON

```json
{
  "nome": "Camiseta básica",
  "categoria": "Parte de cima",
  "tipo": "Camiseta",
  "cor": "Preto",
  "estampa": "Lisa",
  "descricao": "Camiseta básica de manga curta",
  "imagemUrl": "",
  "indisponivel": false,
  "motivoIndisponibilidade": null
}
```

*Observação: o exemplo acima ilustra a estrutura de uma roupa. Para atender ao requisito de apresentar um documento real retornado pela API, substitua-o por um registro obtido do banco de dados quando a conexão com o MongoDB estiver funcionando.*

## Banco de dados: MongoDB

O projeto utiliza o MongoDB Atlas para armazenar as roupas cadastradas. Diferentemente de bancos relacionais, como o MySQL, que organizam os dados em tabelas compostas por linhas e colunas, o MongoDB utiliza coleções que armazenam documentos no formato BSON, semelhante ao JSON.

Cada roupa é armazenada como um documento dentro da coleção correspondente ao modelo `Roupa`. Os documentos possuem um identificador `_id`, gerado pelo MongoDB como um ObjectId, geralmente representado por uma sequência hexadecimal de 24 caracteres.

Essa estrutura é diferente da utilizada em bancos SQL, nos quais é comum encontrar identificadores numéricos, como `1`, `2` ou `3`. No MongoDB, o identificador é representado por uma string hexadecimal, e não por um número sequencial.

## Como executar o projeto

### 1. Backend

Entre na pasta `Backend`:

```bash
cd Backend
npm install
```

Configure o arquivo `.env` com a variável de conexão do MongoDB:

```env
DATABASE_URL="SUA_URL_DE_CONEXAO"
```

Inicie o servidor utilizando o script de desenvolvimento configurado no `package.json`:

```bash
npm run dev
```

A API estará disponível em `http://localhost:3000`.

### 2. Frontend

Em outro terminal, entre na pasta `Frontend`:

```bash
cd Frontend
npm install
```

Crie o arquivo `.env` com a URL da API:

```env
VITE_API_URL=http://localhost:3000
```

Inicie a aplicação:

```bash
npm run dev
```

O Vite disponibilizará o endereço local da aplicação, normalmente `http://localhost:5173`.

### 3. Executar os testes

Dentro da pasta `Frontend`, execute:

```bash
npm test
```

### 4. Gerar a versão de produção

Ainda na pasta `Frontend`:

```bash
npm run build
```

## Objetivo

O objetivo do projeto é oferecer uma maneira prática de organizar roupas digitalmente, facilitando a visualização e o gerenciamento das peças cadastradas em um único lugar.
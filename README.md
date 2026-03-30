# CRUD de Cars com MySQL

Projeto desenvolvido em **Node.js + Express + MySQL**, com CRUD completo da tabela `cars`.

## Estrutura do projeto

```bash
FullStack_Trab02/
├── package.json
├── server.js
└── src/
    ├── app.js
    ├── config/
    │   └── mysql.js
    ├── controllers/
    │   └── carController.js
    ├── middlewares/
    │   └── validateCar.js
    ├── models/
    │   └── carModel.js
    ├── repositories/
    │   └── carRepository.js
    └── routes/
        └── carRoutes.js
```

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- mysql2

## Passo a passo para rodar o projeto

### 1. Instalar as dependências

Abra o terminal dentro da pasta do projeto e rode:

```bash
npm install
```

### 2. Criar o banco de dados no MySQL

Execute os comandos abaixo no seu MySQL:

```sql
CREATE DATABASE loja_de_carros;

USE loja_de_carros;

CREATE TABLE cars (
    id INT NOT NULL AUTO_INCREMENT,
    modelo VARCHAR(100) NOT NULL,
    marca VARCHAR(100) NOT NULL,
    ano INT NOT NULL,
    PRIMARY KEY (id)
);
```

### 3. Conferir as credenciais do banco

No arquivo `src/config/mysql.js`, ajuste conforme o seu MySQL:

```js
const mysql = require('mysql2/promise');

const conexao = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'loja_de_carros'
});
```

Se a sua senha do MySQL não estiver vazia, troque o campo `password`.

### 4. Rodar o projeto

No terminal, execute:

```bash
npm start
```

Se estiver tudo certo, aparecerá:

```bash
Servidor rodando na porta 3000
```

## Rotas disponíveis

### Listar todos os carros

```http
GET http://localhost:3000/cars
```

### Buscar carro por ID

```http
GET http://localhost:3000/cars/1
```

### Criar carro

```http
POST http://localhost:3000/cars
Content-Type: application/json
```

Body:

```json
{
  "modelo": "Civic",
  "marca": "Honda",
  "ano": 2022
}
```

### Atualizar carro

```http
PUT http://localhost:3000/cars/1
Content-Type: application/json
```

Body:

```json
{
  "modelo": "Corolla",
  "marca": "Toyota",
  "ano": 2023
}
```

### Deletar carro

```http
DELETE http://localhost:3000/cars/1
```

## Como testar

Você pode testar usando:

- Postman
- Insomnia
- Thunder Client no VS Code

## Observação importante

O projeto foi deixado apenas com **MySQL**, sem MongoDB, para ficar mais simples de rodar e mais alinhado com a atividade do CRUD de `cars`.
# Tarefa-2---FullStack
# Tarefa-2---FullStack

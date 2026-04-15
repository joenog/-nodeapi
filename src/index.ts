import express from "express";  // Importa o módulo Express para criar o servidor
import { config } from "dotenv"; // Importa a função config do módulo dotenv para carregar as variáveis de ambiente do arquivo .env

config(); // Carrega as variáveis de ambiente do arquivo .env para process.env

const app = express(); // Cria uma instância do aplicativo Express
const port = process.env.PORT || 8080;

app.listen(port, () => console.log("Server is running on port " + port));

app.get("/", (req, res) => {
  res.send(`<h1>CRUD Node.js</h1>`);
})
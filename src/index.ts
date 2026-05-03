import express from "express";
import { config } from "dotenv";
import { GetUsersController } from "./controllers/get-users/get-users";
import { MongoGetUsersRepository } from "./repositories/get-users/mongo-get-users";
import { MongoClient } from "./database/mongo";
import { MongoCreateUserRepository } from "./repositories/create-user/mongo-create-user";
import { CreateUserController } from "./controllers/cretae-user/create-user";

const main = async () => {
  config(); // Carrega as variáveis .env
  const app = express(); // Cria uma instância do Express para configurar o servidor
  app.use(express.json()); // Middleware para parsear JSON no corpo das requisições

  await MongoClient.connect(); // Conecta ao banco de dados MongoDB antes de iniciar o servidor

  // Define a rota para obter os usuários
  app.get("/users", async (req, res) => {
    const mongoGetUsersRepository = new MongoGetUsersRepository(); // Criação do repositório e do controlador para obter os usuários

    const getUsersController = new GetUsersController(mongoGetUsersRepository); // Injeção de dependência do repositório no controlador

    const { statusCode, body } = await getUsersController.handle(); // Chama o método handle do controlador para obter os usuários e aguarda a resposta

    return res.status(statusCode).send(body);
  });

  app.post("/users", async (req, res) => {
    const mongoCreateUserRepository = new MongoCreateUserRepository(); // Criação do repositório para criar um usuário

    const createUserController = new CreateUserController(
      mongoCreateUserRepository,
    ); // Injeção de dependência do repositório no controlador

    const { statusCode, body } = await createUserController.handle({
      body: req.body,
    }); // Chama o método handle do controlador para criar um usuário

    return res.status(statusCode).send(body); // Envia a resposta com o status code e o corpo retornados pelo controlador
  });

  const port = process.env.PORT || 8080;

  app.listen(port, () => console.log("Server is running on port " + port));
};

main();

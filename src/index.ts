import express from "express"; 
import { config } from "dotenv";
import { GetUsersController } from "./controllers/get-users/get-users";
import { MongoGetUsersRepository } from "./repositories/get-users/mongo-get-users";
import { MongoClient } from "./database/mongo";


const main = async () => {
  config(); // Carrega as variáveis .env
  const app = express();
  
  await MongoClient.connect(); // Conecta ao banco de dados MongoDB antes de iniciar o servidor
  
  // Define a rota para obter os usuários
  app.get("/users", async (req, res) => {
    const mongoGetUsersRepository = new MongoGetUsersRepository();  // Criação do repositório e do controlador para obter os usuários

    const getUsersController = new GetUsersController(mongoGetUsersRepository); // Injeção de dependência do repositório no controlador

    const { body, statusCode } = await getUsersController.handle(); // Chama o método handle do controlador para obter os usuários e aguarda a resposta
    
    res.send(body).status(statusCode);
  })
  
  const port = process.env.PORT || 8080;

  app.listen(port, () => console.log("Server is running on port " + port));
}

main();

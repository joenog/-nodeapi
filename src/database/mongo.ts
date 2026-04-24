import { MongoClient as Mongo, Db} from "mongodb";
import dotenv from "dotenv";

dotenv.config(); // Carrega as variáveis de ambiente do arquivo .env para process.env

export const MongoClient = {
  client: undefined as unknown as Mongo,
  db: undefined as unknown as Db,

  async connect() {
    const url = process.env.MONGO_URL || "";
    const username = process.env.MONGO_USERNAME || "";
    const password = process.env.MONGO_PASSWORD || "";

    const client = new Mongo(url, { auth: {username, password} });
    const db = await client.db("users-db"); // Substitua "crud-node" pelo nome do seu banco de dados

    this.client = client;
    this.db = db;

    console.log("Connected to MongoDB");

    // Lógica para conectar ao MongoDB usando as variáveis acima
  }
}
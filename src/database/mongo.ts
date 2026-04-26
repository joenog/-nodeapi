import { MongoClient as Mongo, Db } from "mongodb";
import dotenv from "dotenv";

dotenv.config(); // Carrega as variáveis de ambiente do arquivo .env para process.env

export const MongoClient = {
  client: undefined as unknown as Mongo,
  db: undefined as unknown as Db,

  async connect() {
    const url = process.env.MONGO_URL || "";

    const client = new Mongo(url);
    const db = client.db("users-db");

    this.client = client;
    this.db = db;

    console.log("Connected to MongoDB");

    // Lógica para conectar ao MongoDB usando as variáveis acima
  },
};

import { IGetUsersRepository } from "../../controllers/get-users/protocols";
import { MongoClient } from "../../database/mongo";
import { User } from "../../models/user";
import { MongoUser } from "../mongo-protocols";

export class MongoGetUsersRepository implements IGetUsersRepository {
  async getUsers(): Promise<User[]> {
    const users = await MongoClient.db
      .collection<MongoUser>("users") // omitir o campo 'id' do tipo User, pq o MongoDB usa '_id' como id
      .find({})
      .toArray(); // Substitua "users" pelo nome da sua coleção de usuários

    return users.map(({ _id, ...rest }) => ({
      ...rest,
      id: _id.toHexString(),
    })); // Converte o campo '_id' do MongoDB para 'id' e retorna os usuários como um array de User
  }
}

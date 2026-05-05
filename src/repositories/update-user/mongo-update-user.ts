import { ObjectId } from "mongodb";
import {
  IUpdateUserRepository,
  UpdateUserParams,
} from "../../controllers/update-user/protocols";
import { MongoClient } from "../../database/mongo";
import { User } from "../../models/user";
import { MongoUser } from "../mongo-protocols";

export class MongoUpdateUserRepository implements IUpdateUserRepository {
  async updateUser(id: string, params: UpdateUserParams): Promise<User> {
    // atualizar o usuário no banco de dados
    await MongoClient.db
      .collection("users")
      .updateOne({ _id: new ObjectId(id) }, { $set: { ...params } });
    //objetId é necessário para buscar o usuário pelo id, pois o id é armazenado como ObjectId no MongoDB

    // pegar o usuário atualizado para retornar
    const user = await MongoClient.db
      .collection<MongoUser>("users")
      .findOne({ _id: new ObjectId(id) });

    if (!user) {
      throw new Error("User not found");
    }
    // converter o _id para id e retornar o usuário atualizado
    const { _id, ...rest } = user;

    return { id: _id.toHexString(), ...rest };
  }
}

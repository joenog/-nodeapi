import { MongoClient } from "../../database/mongo";
import {
  CreateUserParams,
  ICreateUserRepository,
} from "../../controllers/create-user/protocols";
import { User } from "../../models/user";
import { MongoUser } from "../mongo-protocols";

export class MongoCreateUserRepository implements ICreateUserRepository {
  async create(params: CreateUserParams): Promise<User> {
    // Insert the new user into the MongoDB collection
    const { insertedId } = await MongoClient.db
      .collection("users")
      .insertOne(params);

    // Retrieve the newly created user using the inserted ID
    const user = await MongoClient.db
      .collection<MongoUser>("users")
      .findOne({ _id: insertedId });

    if (!user) {
      throw new Error("User not found after creation");
    }

    const { _id, ...rest } = user;

    return { id: _id.toHexString(), ...rest } as User;
  }
}

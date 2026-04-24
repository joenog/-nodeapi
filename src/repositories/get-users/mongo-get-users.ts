import { IGetUsersRepository } from "../../controllers/get-users/protocols";
import { User } from "../../models/user";

export class MongoGetUsersRepository implements IGetUsersRepository {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async getUsers(): Promise<User[]> {
    return [{
      firstName: 'John',
      lastName: 'Doe',
      email: 'jon@gmail.com',
      password: '12345678'
    }]
  }
}
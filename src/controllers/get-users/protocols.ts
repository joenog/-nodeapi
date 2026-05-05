import { User } from "../../models/user";

// define a method getUsers that returns a promise of an array of User
export interface IGetUsersRepository {
  getUsers(): Promise<User[]>;
}

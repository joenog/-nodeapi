import { User } from "../../models/user";

// Define the parameters required to create a user
export interface CreateUserParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}
// Define the interface for the CreateUserRepository which will handle the user creation logic
export interface ICreateUserRepository {
  create(params: CreateUserParams): Promise<User>;
}

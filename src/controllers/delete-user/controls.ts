import { User } from "../../models/user";

// Define as interfaces para o controlador e repositório de exclusão de usuário
export interface IDeleteUserRepository {
  deleteUser(id: string): Promise<User>;
}

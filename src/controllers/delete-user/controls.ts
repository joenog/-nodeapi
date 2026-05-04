import { User } from "../../models/user";
import { HttpRequest, HttpResponse } from "../protocols";

// Define as interfaces para o controlador e repositório de exclusão de usuário
export interface IDeleteUserRepository {
  deleteUser(id: string): Promise<User>
}

export interface IDeleteUserController {
  handle(httpRequest: HttpRequest<{ id: string }>): Promise<HttpResponse<User>>
}

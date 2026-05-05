/* eslint-disable @typescript-eslint/no-unused-vars */
import { ok, serverError } from "../helpers";
import { HttpResponse, IController } from "../protocols";
import { IGetUsersRepository } from "./protocols";
import { User } from "../../models/user";

export class GetUsersController implements IController {
  // Injeção de dependência do repositório
  constructor(private readonly getUsersRepository: IGetUsersRepository) {}

  async handle(): Promise<HttpResponse<User[] | string>> {
    // Implementação do método handle para obter os usuários
    try {
      const users = await this.getUsersRepository.getUsers();
      return ok<User[]>(users);
    } catch (error) {
      return serverError();
    }
  }
}

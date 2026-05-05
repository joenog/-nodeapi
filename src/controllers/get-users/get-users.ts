import { IController } from "../protocols";
import { IGetUsersRepository } from "./protocols";

export class GetUsersController implements IController {
  // Injeção de dependência do repositório
  constructor(private readonly getUsersRepository: IGetUsersRepository) {}

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async handle(): Promise<any> {
    // Implementação do método handle para obter os usuários
    try {
      const users = await this.getUsersRepository.getUsers();

      return {
        statusCode: 200,
        body: users,
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: {
          message: "Internal server error",
          error: error instanceof Error ? error.message : error,
        },
      };
    }
  }
}

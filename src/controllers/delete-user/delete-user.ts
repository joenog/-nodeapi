import { User } from "../../models/user";
import { HttpRequest, HttpResponse } from "../protocols";
import { IDeleteUserController, IDeleteUserRepository } from "./controls";

  export class DeleteUserController implements IDeleteUserController {
    constructor(private readonly deleteUserRepository: IDeleteUserRepository) {}
    async handle(httpRequest: HttpRequest<User>): Promise<HttpResponse<User>> {
      try {
        const id = httpRequest?.params?.id as string;

        if (!id) {
          return {
            statusCode: 400,
            body: "Missing user id in request params",
          };
        }

        const deletedUser = await this.deleteUserRepository.deleteUser(id);

        return {
          statusCode: 200,
          body: deletedUser,
        };
      } catch (error) {
        return {
          statusCode: 500,
          body: "Internal server error" + error,
        }
      }
    }
}
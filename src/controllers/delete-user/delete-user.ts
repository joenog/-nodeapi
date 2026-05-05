/* eslint-disable @typescript-eslint/no-unused-vars */
import { ok, serverError } from "../helpers";
import { User } from "../../models/user";
import { badRequest } from "../helpers";
import { HttpRequest, HttpResponse, IController } from "../protocols";
import { IDeleteUserRepository } from "./controls";

export class DeleteUserController implements IController {
  constructor(private readonly deleteUserRepository: IDeleteUserRepository) {}
  async handle(
    httpRequest: HttpRequest<User>,
  ): Promise<HttpResponse<User | string>> {
    try {
      const id = httpRequest?.params?.id as string;

      if (!id) {
        return badRequest("Missing user ID");
      }

      const deletedUser = await this.deleteUserRepository.deleteUser(id);

      return ok<User>(deletedUser);
    } catch (error) {
      return serverError();
    }
  }
}

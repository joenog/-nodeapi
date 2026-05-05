/* eslint-disable @typescript-eslint/no-unused-vars */
import { ok } from "../helpers";
import { User } from "../../models/user";
import { badRequest, serverError } from "../helpers";
import { HttpRequest, HttpResponse, IController } from "../protocols";
import { IUpdateUserRepository, UpdateUserParams } from "./protocols";

export class UpdateUserController implements IController {
  constructor(private readonly updateUserRepository: IUpdateUserRepository) {}
  async handle(
    httpRequest: HttpRequest<UpdateUserParams>,
  ): Promise<HttpResponse<User | string>> {
    try {
      // extrair o id do usuário dos parâmetros da requisição
      const id = httpRequest.params?.id as string;
      const body = httpRequest.body;

      if (!id) {
        return badRequest("Missing user id");
      }

      if (!body) {
        return badRequest("Missing user data to update");
      }

      const allowedFieldsToUpdate: (keyof UpdateUserParams)[] = [
        "firstName",
        "lastName",
        "password",
      ];
      const someFieldsNotAllowedToUpdate = Object.keys(body).some(
        (key) => !allowedFieldsToUpdate.includes(key as keyof UpdateUserParams),
      );

      if (someFieldsNotAllowedToUpdate) {
        return badRequest("Some fields are not allowed to be updated");
      }

      const updateUser = await this.updateUserRepository.updateUser(id, body);

      return ok<User>(updateUser);
    } catch (error) {
      return serverError();
    }
  }
}

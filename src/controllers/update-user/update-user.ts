import { User } from "../../models/user";
import { HttpRequest, HttpResponse } from "../protocols";
import {
  IUpdateUserController,
  IUpdateUserRepository,
  UpdateUserParams,
} from "./protocols";

export class UpdateUserController implements IUpdateUserController {
  constructor(private readonly updateUserRepository: IUpdateUserRepository) {}
  async handle(
    httpRequest: HttpRequest<UpdateUserParams>,
  ): Promise<HttpResponse<User>> {
    try {
      // extrair o id do usuário dos parâmetros da requisição
      const id = httpRequest.params?.id as string;
      const body = httpRequest.body;

      if (!id) {
        return {
          statusCode: 400,
          body: "Missing user id in request params",
        };
      }

      if (!body) {
        return {
          statusCode: 400,
          body: "Missing request body",
        };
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
        return {
          statusCode: 400,
          body:
            "Some fields are not allowed to be updated. Allowed fields: " +
            allowedFieldsToUpdate.join(", "),
        };
      }

      const updateUser = await this.updateUserRepository.updateUser(id, body);

      return {
        statusCode: 200,
        body: updateUser,
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: "Internal server error" + error,
      };
    }
  }
}

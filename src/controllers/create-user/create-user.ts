/* eslint-disable @typescript-eslint/no-unused-vars */
import validator from "validator";
import { User } from "../../models/user";
import { HttpRequest, HttpResponse, IController } from "../protocols";
import { CreateUserParams, ICreateUserRepository } from "./protocols";
import { badRequest, created, serverError } from "../helpers";

export class CreateUserController implements IController {
  constructor(private readonly createUserRepository: ICreateUserRepository) {}

  async handle(
    httpRequest: HttpRequest<CreateUserParams>,
  ): Promise<HttpResponse<User | string>> {
    try {
      // verificar campos obrigatórios
      const requiredFields = ["firstName", "lastName", "email", "password"];
      for (const field of requiredFields) {
        if (!httpRequest?.body?.[field as keyof CreateUserParams]?.length) {
          badRequest(`Missing required field: ${field}`);
        }
      }

      // validar email
      const emailIsValid = validator.isEmail(httpRequest.body!.email);
      if (!emailIsValid) {
        return badRequest("Invalid email format");
      }

      // validar senha (mínimo 6 caracteres)
      if (httpRequest.body!.password.length < 6) {
        return badRequest("Password must be at least 6 characters long");
      }

      const user = await this.createUserRepository.create(httpRequest.body!);

      return created<User>(user);
    } catch (error) {
      return serverError();
    }
  }
}

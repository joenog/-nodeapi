import { User } from "../../models/user";
import { HttpResponse } from "../protocols";

// define a method getUsers that returns a promise of an array of User
export interface IGetUsersRepository {
  getUsers(): Promise<User[]>;
}

// define a method handle that returns a promise of HttpResponse containing an array of User
export interface IGetUsersController {
  handle(): Promise<HttpResponse<User[]>>;
}

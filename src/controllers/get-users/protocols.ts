import { User } from '../../models/user';
import { HttpResponse } from '../protocols';

// Repository interface for fetching users from the data source
export interface IGetUsersRepository {
  getUsers(): Promise<User[]>;
}

// Controller interface for handling the get users request
// recebe uma resposta HTTP contendo um array de usuários ou um erro
export interface IGetUsersController {
  handle(): Promise<HttpResponse<User[]>>;
}

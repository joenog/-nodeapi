import { User } from '../../models/user';
import { HttpResponse } from '../protocols';

// Repository interface for fetching users from the data source
export interface IGetUsersRepository {
  getUsers(): Promise<User[]>;
}

// Controller interface for handling the get users request
export interface IGetUsersController {
  handle(): Promise<HttpResponse<User[]>>;
}
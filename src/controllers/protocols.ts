// This file defines the interfaces for HTTP requests and responses used in the controllers.
export interface HttpResponse<T> {
  statusCode: HttpStatusCode;
  body: T;
  message?: string;
}

export interface HttpRequest<B> {
  body?: B;
  params?: Record<string, unknown>;
  headers?: Record<string, unknown>;
}

export enum HttpStatusCode {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  SERVER_ERROR = 500,
}

export interface IController {
  handle(httpRequest: HttpRequest<unknown>): Promise<HttpResponse<unknown>>;
}

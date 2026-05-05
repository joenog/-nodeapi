// This file defines the interfaces for HTTP requests and responses used in the controllers.
export interface HttpResponse<T> {
  statusCode: number;
  body: T | string;
  message?: string;
}

export interface HttpRequest<B> {
  body?: B;
  params?: Record<string, unknown>;
  headers?: Record<string, unknown>;
}
export interface IController {
  handle(httpRequest: HttpRequest<unknown>): Promise<HttpResponse<unknown>>;
}

import { HttpResponse } from './HttpResponse';

export class HttpError extends Error {
  public readonly statusCode: number;
  public readonly headers: Record<string, string>;

  constructor(
    statusCode: number,
    message: string,
    headers: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
    this.headers = headers;
  }

  toResponse(): HttpResponse {
    return new HttpResponse(this.statusCode, {
      body: this.message,
      headers: this.headers,
    });
  }
}

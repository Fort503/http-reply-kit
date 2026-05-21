import { HttpStatusCode } from './status-codes';
import type { HttpResponseOptions } from './types';

export class HttpResponse {
  public readonly statusCode: number;
  public readonly body: unknown;
  public readonly headers: Record<string, string>;

  constructor(statusCode: number, options: HttpResponseOptions = {}) {
    this.statusCode = statusCode;
    this.body = options.body ?? null;
    this.headers = options.headers ?? {};
  }

  get isSuccess(): boolean {
    return this.statusCode >= 200 && this.statusCode < 300;
  }

  get isClientError(): boolean {
    return this.statusCode >= 400 && this.statusCode < 500;
  }

  get isServerError(): boolean {
    return this.statusCode >= 500 && this.statusCode < 600;
  }

  get isError(): boolean {
    return this.isClientError || this.isServerError;
  }

  get statusCodeName(): string {
    const entry = Object.entries(HttpStatusCode).find(
      ([, value]) => value === this.statusCode,
    );
    return entry ? entry[0] : 'UNKNOWN';
  }

  toJSON(): Record<string, unknown> {
    return {
      statusCode: this.statusCode,
      body: this.body,
    };
  }
}

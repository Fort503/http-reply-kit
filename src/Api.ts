import { HttpResponse } from './HttpResponse';
import { HttpStatusCode } from './status-codes';
import type { HttpResponseOptions } from './types';

export class Api {
  static ok(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.OK, { body, headers });
  }

  static created(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.CREATED, { body, headers });
  }

  static noContent(headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.NO_CONTENT, { headers });
  }

  static badRequest(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.BAD_REQUEST, { body, headers });
  }

  static unauthorized(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.UNAUTHORIZED, { body, headers });
  }

  static forbidden(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.FORBIDDEN, { body, headers });
  }

  static notFound(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.NOT_FOUND, { body, headers });
  }

  static conflict(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.CONFLICT, { body, headers });
  }

  static unprocessableEntity(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.UNPROCESSABLE_ENTITY, { body, headers });
  }

  static tooManyRequests(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.TOO_MANY_REQUESTS, { body, headers });
  }

  static internalServerError(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.INTERNAL_SERVER_ERROR, { body, headers });
  }

  static notImplemented(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.NOT_IMPLEMENTED, { body, headers });
  }

  static serviceUnavailable(body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(HttpStatusCode.SERVICE_UNAVAILABLE, { body, headers });
  }

  static status(code: number, body?: unknown, headers?: Record<string, string>): HttpResponse {
    return new HttpResponse(code, { body, headers });
  }
}

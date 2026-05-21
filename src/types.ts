export interface HttpResponseOptions {
  body?: unknown;
  headers?: Record<string, string>;
}

export type HttpBody = string | Record<string, unknown> | unknown[] | null | undefined;

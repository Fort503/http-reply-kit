import { HttpError } from '../src/HttpError';

describe('HttpError', () => {
  it('creates an error with status code and message', () => {
    const error = new HttpError(404, 'Not found');
    expect(error.statusCode).toBe(404);
    expect(error.message).toBe('Not found');
    expect(error.name).toBe('HttpError');
  });

  it('is an instance of Error', () => {
    const error = new HttpError(500, 'Server error');
    expect(error).toBeInstanceOf(Error);
  });

  it('converts to HttpResponse', () => {
    const error = new HttpError(400, 'Bad request', { 'X-Error': 'true' });
    const response = error.toResponse();
    expect(response.statusCode).toBe(400);
    expect(response.body).toBe('Bad request');
    expect(response.headers['X-Error']).toBe('true');
  });

  it('defaults headers to empty', () => {
    const error = new HttpError(403, 'Forbidden');
    expect(error.headers).toEqual({});
  });
});

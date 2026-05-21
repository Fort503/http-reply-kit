import { Api } from '../src/Api';

describe('Api', () => {
  it('ok returns 200', () => {
    const res = Api.ok({ id: 1 });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ id: 1 });
  });

  it('created returns 201', () => {
    const res = Api.created({ id: 1 });
    expect(res.statusCode).toBe(201);
  });

  it('noContent returns 204', () => {
    const res = Api.noContent();
    expect(res.statusCode).toBe(204);
    expect(res.body).toBeNull();
  });

  it('badRequest returns 400', () => {
    const res = Api.badRequest('invalid data');
    expect(res.statusCode).toBe(400);
    expect(res.body).toBe('invalid data');
  });

  it('unauthorized returns 401', () => {
    const res = Api.unauthorized('token missing');
    expect(res.statusCode).toBe(401);
  });

  it('forbidden returns 403', () => {
    const res = Api.forbidden('no access');
    expect(res.statusCode).toBe(403);
  });

  it('notFound returns 404', () => {
    const res = Api.notFound('Usuario no encontrado');
    expect(res.statusCode).toBe(404);
    expect(res.body).toBe('Usuario no encontrado');
  });

  it('conflict returns 409', () => {
    const res = Api.conflict('already exists');
    expect(res.statusCode).toBe(409);
  });

  it('unprocessableEntity returns 422', () => {
    const res = Api.unprocessableEntity({ errors: ['name required'] });
    expect(res.statusCode).toBe(422);
  });

  it('tooManyRequests returns 429', () => {
    const res = Api.tooManyRequests('rate limit exceeded');
    expect(res.statusCode).toBe(429);
  });

  it('internalServerError returns 500', () => {
    const res = Api.internalServerError('something broke');
    expect(res.statusCode).toBe(500);
  });

  it('notImplemented returns 501', () => {
    const res = Api.notImplemented('not done yet');
    expect(res.statusCode).toBe(501);
  });

  it('serviceUnavailable returns 503', () => {
    const res = Api.serviceUnavailable('down for maintenance');
    expect(res.statusCode).toBe(503);
  });

  it('status allows arbitrary code', () => {
    const res = Api.status(418, "I'm a teapot");
    expect(res.statusCode).toBe(418);
    expect(res.body).toBe("I'm a teapot");
  });

  it('passes headers correctly', () => {
    const res = Api.ok(null, { 'X-Custom': 'value' });
    expect(res.headers['X-Custom']).toBe('value');
  });
});

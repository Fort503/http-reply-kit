import { HttpResponse } from '../src/HttpResponse';

describe('HttpResponse', () => {
  it('creates a response with status code and body', () => {
    const res = new HttpResponse(200, { body: { message: 'ok' } });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'ok' });
  });

  it('defaults body to null', () => {
    const res = new HttpResponse(204);
    expect(res.body).toBeNull();
  });

  it('defaults headers to empty object', () => {
    const res = new HttpResponse(200);
    expect(res.headers).toEqual({});
  });

  it('detects success status codes', () => {
    expect(new HttpResponse(200).isSuccess).toBe(true);
    expect(new HttpResponse(201).isSuccess).toBe(true);
    expect(new HttpResponse(400).isSuccess).toBe(false);
    expect(new HttpResponse(500).isSuccess).toBe(false);
  });

  it('detects client errors', () => {
    expect(new HttpResponse(400).isClientError).toBe(true);
    expect(new HttpResponse(404).isClientError).toBe(true);
    expect(new HttpResponse(200).isClientError).toBe(false);
  });

  it('detects server errors', () => {
    expect(new HttpResponse(500).isServerError).toBe(true);
    expect(new HttpResponse(503).isServerError).toBe(true);
    expect(new HttpResponse(200).isServerError).toBe(false);
  });

  it('detects errors (client or server)', () => {
    expect(new HttpResponse(400).isError).toBe(true);
    expect(new HttpResponse(500).isError).toBe(true);
    expect(new HttpResponse(200).isError).toBe(false);
  });

  it('returns status code name', () => {
    expect(new HttpResponse(200).statusCodeName).toBe('OK');
    expect(new HttpResponse(404).statusCodeName).toBe('NOT_FOUND');
    expect(new HttpResponse(999).statusCodeName).toBe('UNKNOWN');
  });

  it('serializes to JSON', () => {
    const res = new HttpResponse(200, { body: 'hello' });
    expect(res.toJSON()).toEqual({ statusCode: 200, body: 'hello' });
  });
});

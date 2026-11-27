import { ArgumentsHost, BadRequestException } from '@nestjs/common';
import { ValidationExceptionFilter } from './validation-exception.filter';

function host() {
  const json = jest.fn();
  const status = jest.fn(() => ({ json }));
  const response = { status };
  const http = {
    switchToHttp: () => ({
      getResponse: () => response,
    }),
  };
  return { http: http as unknown as ArgumentsHost, status, json };
}

describe('ValidationExceptionFilter', () => {
  const filter = new ValidationExceptionFilter();

  it('maps class-validator messages to validation_failed', () => {
    const { http, status, json } = host();
    filter.catch(new BadRequestException(['name must be a string']), http);
    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith({
      statusCode: 400,
      errorCode: 'validation_failed',
      message: 'Validation failed',
    });
  });

  it('keeps a string message', () => {
    const { http, json } = host();
    const exception = new BadRequestException('unused');
    exception.getResponse = () => 'id must be a number';
    filter.catch(exception, http);
    expect(json).toHaveBeenCalledWith({ statusCode: 400, message: 'id must be a number' });
  });

  it('passes through an object that is not a field-error list', () => {
    const { http, json } = host();
    const body = { statusCode: 400, message: 'plain', error: 'Bad Request' };
    filter.catch(new BadRequestException(body), http);
    expect(json).toHaveBeenCalledWith(body);
  });
});

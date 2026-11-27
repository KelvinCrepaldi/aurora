import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const raw = exception.getResponse();
    const message =
      typeof raw === 'object' && raw !== null && 'message' in raw
        ? raw.message
        : raw;

    if (Array.isArray(message)) {
      response.status(400).json({
        statusCode: 400,
        errorCode: 'validation_failed',
        message: 'Validation failed',
      });
      return;
    }

    if (typeof raw === 'string') {
      response.status(400).json({ statusCode: 400, message: raw });
      return;
    }

    response.status(400).json(raw);
  }
}

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { errorText } from '../const/error-messages.js';
import { SR } from './server-response.js';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    if (status >= 500) console.error(exception);

    let errors: string[];
    if (exception instanceof HttpException) {
      const payload = exception.getResponse();
      const message =
        typeof payload === 'string'
          ? payload
          : (payload as { message?: string | string[] }).message;
      errors = Array.isArray(message) ? message : [message ?? exception.message];
    } else {
      errors = [errorText('internalError')];
    }

    const body: SR = {
      status:
        status === 401 || status === 403
          ? 'session_expired'
          : status === 404
            ? 'not_found'
            : 'error',
      statusCode: status,
      error: errors,
    };
    response.status(status).json(body);
  }
}

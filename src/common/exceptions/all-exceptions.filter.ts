import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ResponseService } from '../response/response.service';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly responseService: ResponseService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      (exception instanceof HttpException
        ? (exception.getResponse() as any)?.message
        : (exception as any)?.message) || 'Internal Server Error';

    const formatted = this.responseService.failureResponse(
      message,
      status.toString(),
    );

    response.status(status).json(formatted);
  }
}

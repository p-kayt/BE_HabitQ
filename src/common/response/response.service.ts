import { Injectable } from '@nestjs/common';

@Injectable()
export class ResponseService {
  successResponse = (response: Record<string, any> = []) => {
    return {
      success: true,
      ...response,
    };
  };

  failureResponse = (message: string | [], code?: string, remarks?: any) => {
    return {
      success: false,
      error: {
        message,
        code,
      },
      remarks,
    };
  };
}

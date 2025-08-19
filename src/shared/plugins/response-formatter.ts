import { FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';

export interface ResponseMeta {
  status: number;
  message: string;
  timestamp: string;
}

export interface StandardResponse<T = unknown> {
  meta: ResponseMeta;
  data?: T;
}

export interface ErrorResponse {
  meta: ResponseMeta;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
}

declare module 'fastify' {
  interface FastifyReply {
    success<T>(data?: T, message?: string, statusCode?: number): void;
    error(message: string, statusCode?: number, errors?: Array<{field?: string; message: string}>): void;
  }
}

const responseFormatterPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorateReply('success', function<T>(
    this: any,
    data?: T,
    message: string = 'Sucesso',
    statusCode: number = 200
  ) {
    const response: StandardResponse<T> = {
      meta: {
        status: statusCode,
        message,
        timestamp: new Date().toISOString()
      },
      data: data !== undefined ? data : undefined
    };

    return this.status(statusCode).send(response);
  });

  fastify.decorateReply('error', function(
    this: any,
    message: string,
    statusCode: number = 400,
    errors?: Array<{field?: string; message: string}>
  ) {
    const response: ErrorResponse = {
      meta: {
        status: statusCode,
        message,
        timestamp: new Date().toISOString()
      },
      errors: errors && errors.length > 0 ? errors : undefined
    };

    return this.status(statusCode).send(response);
  });
};

export default fp(responseFormatterPlugin, {
  name: 'response-formatter'
}); 
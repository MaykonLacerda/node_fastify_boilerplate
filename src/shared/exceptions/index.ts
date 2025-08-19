type ApplicationExceptionInput = {
  name: string;
  status: number;
  message: string;
  errors?: any[];
};

export class ApplicationException extends Error {
  httpStatus: number;
  errors?: any[];

  constructor({ name, status, message, errors }: ApplicationExceptionInput) {
    super(message);
    this.name = name;
    this.httpStatus = status;
    this.errors = errors;
  }
}

export class BadRequestError extends ApplicationException {
  constructor(message = 'Bad Request') {
    super({ name: 'BadRequest', status: 400, message });
  }
}

export class UnauthorizedError extends ApplicationException {
  constructor(message = 'Unauthorized') {
    super({ name: 'UnauthorizedError', status: 401, message });
  }
}

export class ForbiddenError extends ApplicationException {
  constructor(message: string) {
    super({ name: 'ForbiddenError', status: 403, message });
  }
}

export class ConflictError extends ApplicationException {
  constructor(message: string) {
    super({ name: 'ConflictError', status: 409, message });
  }
}

export class NotFoundError extends ApplicationException {
  constructor(message: string) {
    super({ name: 'NotFoundError', status: 404, message });
  }
}

export class ValidationError extends ApplicationException {
  constructor(message: string, errors?: any[]) {
    super({ name: 'ValidationError', status: 400, message, errors });
  }
}

export class UnknownError extends ApplicationException {
  constructor() {
    super({ name: 'UnknownError', status: 418, message: 'Unknown error' });
  }
}

export class InternalServerError extends ApplicationException {
  constructor(message?: string) {
    super({
      name: 'InternalServerError',
      status: 500,
      message: message || 'Erro interno do servidor',
    });
  }
}

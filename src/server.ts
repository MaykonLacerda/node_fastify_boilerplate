import fastify from 'fastify';
import { loginRoute } from './app/controllers/auth/auth.controller';
import { env } from './shared/config/env';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import helmet from '@fastify/helmet';
import sensible from '@fastify/sensible';
import prismaPlugin from './shared/plugins/prisma';
import authPlugin from './shared/plugins/auth';
import responseFormatterPlugin from './shared/plugins/response-formatter';
import { setAppInstance } from './shared/infra/app/app-instance';
import { MESSAGE } from './shared/constants/messages';

const app = fastify({
  logger: {
    level: env.NODE_ENV === 'production' ? 'info' : 'debug',
    transport: env.NODE_ENV === 'development' ? {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    } : undefined,
  },
  bodyLimit: 10 * 1024 * 1024, // 10MB
});

// Security
app.register(helmet, {
  contentSecurityPolicy: false // Disable for development
});

// CORS
app.register(cors, {
  origin: env.NODE_ENV === 'production'
    ? [env.FRONTEND_URL]
    : true,
  credentials: true,
});

// Utilities
app.register(sensible);

// JWT
app.register(jwt, {
  secret: env.JWT_SECRET,
  sign: {
    expiresIn: '7d'
  }
});

// Database
app.register(prismaPlugin);

// Auth plugin
app.register(authPlugin);

// Response formatter
app.register(responseFormatterPlugin);

// Health check
app.get('/health', async (_, reply) => {
  const healthData = {
    status: 'ok',
    version: process.env.npm_package_version || '1.0.0'
  };
  
  return reply.success(healthData, MESSAGE.SUCCESS.HEALTH.OK);
});

const gracefulShutdown = async () => {
  app.log.info('Shutting down server...');
  await app.close();
  process.exit(0);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

app.setErrorHandler((error, _, reply) => {
  app.log.error(error);

  const statusCode = (error as any)?.httpStatus || error.statusCode || 500;
  const message = error.message || MESSAGE.ERROR.DEFAULT.INTERNAL_SERVER_ERROR;

  // Format validation errors if they exist
  const validationErrors = (error as any)?.validation?.map((err: any) => ({
    field: err.instancePath?.replace('/', '') || err.params?.missingProperty || 'unknown',
    message: err.message || MESSAGE.ERROR.VALIDATION.INVALID
  }));

  const customErrors = (error as any)?.errors?.map((err: any) => ({
    field: err.path || err.field,
    message: err.message
  }));

  const errors = validationErrors || customErrors;

  return reply.error(message, statusCode, errors);
});

app.register(loginRoute, { prefix: '/auth' });

setAppInstance(app);

export { app };
export default app; 
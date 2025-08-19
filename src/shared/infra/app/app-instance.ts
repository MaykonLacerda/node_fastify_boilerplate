import { FastifyInstance } from 'fastify';

let appInstance: FastifyInstance;

export function setAppInstance(app: FastifyInstance) {
  appInstance = app;
}

export function getAppInstance(): FastifyInstance {
  if (!appInstance) {
    throw new Error('App instance not set. Call setAppInstance at server startup.');
  }
  return appInstance;
}

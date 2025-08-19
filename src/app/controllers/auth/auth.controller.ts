import { FastifyPluginAsync } from 'fastify';
import { LoginRequestBody, loginSchema } from '../../schemas/auth/login.schema';
import { validateSchema } from '../../schemas/base/zod';
import { AuthServiceFactory } from '../../../business/services/factories/auth-service.factory';
import { AuthLoginPresenter } from '../../presenters/auth-login.presenter';
import { ApiResponse } from '../../helpers/types/api-response';
import { MESSAGE } from '../../../shared/constants/messages';

export const loginRoute: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Body: LoginRequestBody, Reply: ApiResponse }>('/login', async (request, reply) => {
    await validateSchema(request.body, loginSchema);
    const authService = AuthServiceFactory.create();
    const result = await authService.login(request.body);
    const presenter = AuthLoginPresenter.present(result);

    return reply.success(presenter, MESSAGE.SUCCESS.AUTH.LOGIN);
  });
};
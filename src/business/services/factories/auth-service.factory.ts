import { UserRepositoryFactory } from "../../../infra/repositories/factories/user-repository.factory";
import { getAppInstance } from "../../../shared/infra/app/app-instance";
import { AuthService } from "../implementation/auth.service";

export class AuthServiceFactory {
  static create(): AuthService {
    const userRepository = UserRepositoryFactory.create();
    const app = getAppInstance();

    return new AuthService(userRepository, app);
  }
}
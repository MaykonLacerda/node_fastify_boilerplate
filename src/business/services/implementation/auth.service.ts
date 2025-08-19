import { LoginRequestBody } from "../../../app/schemas/auth/login.schema";
import { SetNewPasswordRequest } from "../../../app/schemas/auth/set-new-password.schema";
import { UserRepository } from "../../../infra/repositories/implementation/user.repository";
import { NotFoundError, UnauthorizedError } from "../../../shared/exceptions";
import { UserStatusEnum } from "../../../enterprise/enums/user-status.enum";
import argon2 from 'argon2';
import { FastifyInstance } from "fastify/types/instance";
import { MESSAGE } from "../../../shared/constants/messages";

export type LoginResponse = {
  userId: string;
  token: string;
  roles: string[];
}

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly app: FastifyInstance
  ) { }

  async login(data: LoginRequestBody): Promise<LoginResponse> {
    try {
      const { cpf, password } = data;
      const user = await this.userRepository.findOne({ cpf });

      if (!user) throw new NotFoundError(MESSAGE.ERROR.USER.NOT_FOUND);

      const { password: hashedPassword } = user;
      const isPasswordValid = await this._verify(hashedPassword, password);

      if (!isPasswordValid) throw new UnauthorizedError(MESSAGE.ERROR.AUTH.INCORRECT_CREDENTIALS);

      const token = await this._generateToken(user.id, user.roles);

      return {
        userId: user.id,
        token,
        roles: user.roles,
      };
    } catch (error) {
      throw new UnauthorizedError(MESSAGE.ERROR.AUTH.INCORRECT_CREDENTIALS);
    }
  };

  async setNewPassword(data: SetNewPasswordRequest) {
    const { cpf, password } = data;
    const user = await this.userRepository.findOne({ cpf });

    if (!user) throw new NotFoundError(MESSAGE.ERROR.USER.NOT_FOUND);
    
    const hashedPassword = await this._hashPassword(password);

    await this.userRepository.update({ password: hashedPassword, status: UserStatusEnum.VALIDATED }, { id: user.id });

    return;
  };

  private async _hashPassword(password: string): Promise<string> {
    return argon2.hash(password, {
      memoryCost: 2 ** 15,
      timeCost: 2,
      parallelism: 1,
      hashLength: 32,
    });
  }

  private async _verify(hashedPassword: string, newPassword: string): Promise<boolean> {
    return argon2.verify(hashedPassword, newPassword);
  }

  private async _generateToken(userId: string, roles: string[]): Promise<string> {
    return this.app.jwt.sign({
      userId,
      roles,
    });
  }
}

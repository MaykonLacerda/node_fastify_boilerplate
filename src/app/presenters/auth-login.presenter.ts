import { LoginResponse } from "../../business/services/implementation/auth.service";
import { Serializable } from "../../shared/types/seriarizable";

export class AuthLoginPresenter {
  static present(data: LoginResponse): Serializable {
    return {
      userId: data.userId,
      token: data.token,
      roles: data.roles,
    };
  }
} 
import { UserRepository } from "../implementation/user.repository";

export class UserRepositoryFactory {
  static create(): UserRepository {
    return new UserRepository();
  }
}
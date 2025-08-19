import { Prisma, User } from '@prisma/client';

import { prisma } from '../../../shared/infra/prisma';
import { filterPaginationQuery, PaginationQuery } from '../../../shared/utils/pagination';

export class UserRepository {
  async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }

  async update(data: Prisma.UserUpdateInput, where: Prisma.UserWhereUniqueInput): Promise<User> {
    return prisma.user.update({ where, data });
  }

  async findOne(where: Prisma.UserWhereInput): Promise<User | null> {
    if ('cpf' in where) {
      return prisma.user.findUnique({ where: { cpf: where.cpf as string } });
    }
    return prisma.user.findFirst({ where });
  }

  async findMany(where: Prisma.UserWhereInput, query?: PaginationQuery): Promise<User[]> {
    return prisma.user.findMany({
      where,
      ...filterPaginationQuery(query),
      orderBy: { createdAt: 'desc' },
    });
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<User> {
    return prisma.user.delete({ where });
  }
}

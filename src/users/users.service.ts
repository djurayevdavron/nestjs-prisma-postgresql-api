import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({
      include: {
        products: true,
      },
    });
  }

  create(data: { name: string; email: string }) {
    return this.prisma.user.create({
      data,
    });
  }
}
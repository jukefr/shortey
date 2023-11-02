import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon2 from 'argon2';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  public async signup(dto: AuthDto) {
    const hash = await argon2.hash(dto.password);

    try {
      // save the user in db
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          hash: hash,
        },
      });

      delete user.hash;
      return user;
    } catch (err) {
      // ! Handle duplicate email
      if (
        err instanceof PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        throw new ForbiddenException('Email already in use.');
      }
      throw err;
    }
  }

  public async login(dto: AuthDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        email: dto.email,
      },
    });
    if (!user) {
      throw new ForbiddenException('Credentials incorrect.');
    }

    const passwordMatch = await argon2.verify(user.hash, dto.password);

    if (!passwordMatch) {
      throw new ForbiddenException('Credentials incorrect.');
    }

    delete user.hash;
    return user;
  }
}

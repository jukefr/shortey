import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDto } from './dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  public async signup(dto: AuthDto) {
    // const user = await this.prisma.user.create({});
  }

  public login(dto: AuthDto) {}
}

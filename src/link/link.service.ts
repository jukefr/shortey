import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLinkDto } from './dto';

@Injectable()
export class LinkService {
  constructor(private prisma: PrismaService) {}

  public async getLink(linkId: number) {
    const link = await this.prisma.link.findFirst({
      where: {
        id: linkId,
      },
    });

    if (!link) {
      throw new NotFoundException('Link does not exist.');
    }

    return link;
  }

  public async createLink(userId: number, dto: CreateLinkDto) {
    const link = await this.prisma.link.create({
      data: {
        ...dto,
        userId,
      },
    });
    return link;
  }

  public async deleteLink(userId: number, linkId: number) {
    const link = await this.prisma.link.findFirst({
      where: {
        id: linkId,
      },
    });

    if (!link) {
      throw new NotFoundException('Link does not exist.');
    }

    if (link.userId !== userId) {
      throw new ForbiddenException('Link does not belong to you.');
    }

    await this.prisma.link.delete({
      where: {
        id: linkId,
      },
    });
  }
}

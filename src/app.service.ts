import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  // GET
  getHello(): string {
    return 'Hello World!';
  }

  // POST
  async create(createStory: {
    title: string;
    content: string;
    region: string;
  }) {
    return this.prisma.story.create({
      data: createStory,
    });
  }

  // GET
  async findAll() {
    return this.prisma.story.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // GET
  async findOne(id: string) {
    const story = await this.prisma.story.findUnique({
      where: { id },
    });

    if (!story) {
      throw new NotFoundException(`Story with ID ${id} not found`);
    }

    return story;
  }

  // PATCH
  async update(id: string, updateStory: {
    title: string;
    content: string;
    region: string;
  }) {
    // Verificar que la historia existe
    await this.findOne(id);

    return this.prisma.story.update({
      where: { id },
      data: updateStory,
    });
  }

  // DELETE
  async remove(id: string) {
    // Verificar que la historia existe
    await this.findOne(id);

    return this.prisma.story.delete({
      where: { id },
    });
  }
}

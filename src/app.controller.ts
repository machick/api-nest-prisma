import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

@Controller('stories')
export class StoriesController {
  constructor(private readonly appService: AppService) {}

  @Post()
  create(@Body() createStory: {
    title: string;
    content: string;
    region: string;
  }) {
    return this.appService.create(createStory);
  }

  @Get()
  findAll() {
    return this.appService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStory: {
    title: string;
    content: string;
    region: string;
  }) {
    return this.appService.update(id, updateStory);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.appService.remove(id);
  }
} 

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  NotFoundException,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './community.type';

@Controller('api/communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const community = this.communitiesService.findOne(id);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  @Post()
  create(@Body() createCommunityDto: CreateCommunityDto) {
    return this.communitiesService.create(createCommunityDto);
  }
}


import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CreateCommunityDto } from './community.type';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community | undefined {
    return this.communities.find((community) => community.id === id);
  }

  create(data: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}

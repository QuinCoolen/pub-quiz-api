import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { Team } from './entities/team.entity';
import { TeamRepository } from './team.repository';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: TeamRepository,
    private readonly em: EntityManager,
  ) {}

  create() {
    return 'This action adds a new team';
  }

  findAll() {
    return this.teamRepository.findAll();
  }

  findOne(id: number) {
    return `This action returns a #${id} team`;
  }

  update(id: number) {
    return `This action updates a #${id} team`;
  }

  remove(id: number) {
    return `This action removes a #${id} team`;
  }
}

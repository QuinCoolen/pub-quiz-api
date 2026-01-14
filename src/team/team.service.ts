import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { Team } from './entities/team.entity';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository } from '@mikro-orm/core';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: EntityRepository<Team>,
    private readonly em: EntityManager,
  ) {}

  async create(team: CreateTeamDto) {
    const newTeam = this.teamRepository.create(team)
    await this.em.persist(newTeam).flush();
    return team;
  }

  async findAll() {
    return this.teamRepository.findAll();
  }

  async findOne(id: string) {
    const team = await this.teamRepository.findOne({
      id,
    });

    if (!team) {
      throw new NotFoundException();
    }

    return team;
  }

  async update(id: number) {
    return `This action updates a #${id} team`;
  }

  async remove(id: number) {
    return `This action removes a #${id} team`;
  }
}

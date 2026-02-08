import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { Team } from './entities/team.entity';
import { wrap, EntityManager, EntityRepository } from '@mikro-orm/postgresql';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: EntityRepository<Team>,
    private readonly em: EntityManager,
  ) {}

  async create(team: CreateTeamDto) {
    const newTeam = this.teamRepository.create(team);
    await this.em.persist(newTeam).flush();
    return newTeam;
  }

  async findAll() {
    return this.teamRepository.findAll();
  }

  async findOne(id: string) {
    const team = await this.teamRepository.findOne({ id });

    if (!team) {
      throw new NotFoundException();
    }

    return team;
  }

  async update(id: string, team: UpdateTeamDto) {
    const exisitingTeam = await this.teamRepository.findOne({ id });

    if (!exisitingTeam) {
      throw new NotFoundException();
    }

    wrap(exisitingTeam).assign(team);

    await this.em.flush();

    return exisitingTeam;
  }

  async remove(id: string) {
    const team = await this.teamRepository.findOne({ id });

    if (!team) {
      throw new NotFoundException();
    }

    await this.em.remove(team).flush();

    return true;
  }
}

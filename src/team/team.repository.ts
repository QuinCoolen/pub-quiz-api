import { EntityRepository } from '@mikro-orm/postgresql';
import { Team } from './entities/team.entity';

export class TeamRepository extends EntityRepository<Team> {}

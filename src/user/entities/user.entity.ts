import {
  Entity,
  EntityRepositoryType,
  ManyToOne,
  Property,
} from '@mikro-orm/core';
import { BaseEntity } from '../../shared/entities/base.entity';
import { Team } from '../../team/entities/team.entity';
import { UserRepository } from '../user.repository';

@Entity({ repository: () => UserRepository })
export class User extends BaseEntity {
  [EntityRepositoryType]?: UserRepository;

  @Property()
  username!: string;

  @Property({ hidden: true })
  password!: string;

  @ManyToOne()
  team!: Team;

  constructor(username: string, hashedPassword: string, team: Team) {
    super();
    this.username = username;
    this.password = hashedPassword;
    this.team = team;
  }
}

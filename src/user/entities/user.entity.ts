import {
  Entity,
  EntityRepositoryType,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import { Team } from '../../team/entities/team.entity';
import { UserRepository } from '../user.repository';

@Entity({ repository: () => UserRepository })
export class User {
  [EntityRepositoryType]?: UserRepository;

  @PrimaryKey({ type: 'uuid', defaultRaw: 'gen_random_uuid()' })
  id!: string;

  @Property()
  createdAt = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt = new Date();
  
  @Property()
  username!: string;

  @Property({ hidden: true })
  password!: string;

  @ManyToOne()
  team: Team;

  constructor(username: string, hashedPassword: string, team: Team) {
    this.username = username;
    this.password = hashedPassword;
    this.team = team;
  }
}

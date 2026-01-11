import {
  Collection,
  Entity,
  EntityRepositoryType,
  OneToMany,
  Property,
} from '@mikro-orm/core';
import slug from 'slug';
import { BaseEntity } from '../../shared/entities/base.entity';
import { User } from '../../user/entities/user.entity';
import { TeamRepository } from '../team.repository';

@Entity({ repository: () => TeamRepository })
export class Team extends BaseEntity {
  [EntityRepositoryType]?: TeamRepository;

  @Property({ unique: true })
  slug!: string;

  @Property()
  name!: string;

  @Property()
  color: string;

  @Property({ nullable: true })
  logo: string;

  @OneToMany(() => User, (user) => user.team)
  users = new Collection<User>(this);

  constructor(name: string) {
    super();
    this.name = name;
    this.slug = slug(name, { lower: true });
    this.color = '#FFFFFF';
    this.logo = 'images/placeholder.png';
  }
}

import {
  BeforeCreate,
  BeforeUpdate,
  Collection,
  Entity,
  EntityRepositoryType,
  OneToMany,
  OptionalProps,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import slug from 'slug';
import { User } from '../../user/entities/user.entity';
import { TeamRepository } from '../team.repository';

@Entity({ repository: () => TeamRepository })
export class Team {
  [EntityRepositoryType]?: TeamRepository;
  [OptionalProps]?: 'createdAt' | 'updatedAt' | 'slug' | 'color' | 'logo';
  
  @PrimaryKey({ type: 'uuid', defaultRaw: 'gen_random_uuid()' })
  id!: string;

  @Property()
  createdAt = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt = new Date();

  @Property({ unique: true })
  slug!: string;

  @Property()
  name!: string;

  @Property()
  color: string = '#FFFFFF';

  @Property()
  logo: string = 'images/placeholder.png';

  @OneToMany(() => User, user => user.team, { hidden: true })
  users = new Collection<User>(this);

  @BeforeCreate()
  @BeforeUpdate ()
  generateSlug() {
    this.slug = slug(this.name, { lower: true });
  }

  
}

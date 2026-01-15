import { EntityManager, wrap } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable, NotFoundException } from '@nestjs/common';
import argon2 from 'argon2';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserRepository } from './user.repository';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: UserRepository,
    private readonly em: EntityManager,
  ) {}

  async create(user: CreateUserDto) {
    const { username, password, teamId } = user;

    const passwordHash = await argon2.hash(password);

    const newUser = this.userRepository.create({
      username,
      password: passwordHash,
      team: teamId,
    });
    await this.em.persist(newUser).flush();
    return newUser;
  }

  async findAll() {
    return this.userRepository.findAll();
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({ id });

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }

  async addUserToTeam(userId: string, teamId: string) {
    const user = await this.userRepository.findOneOrFail({ id: userId });

    if (!user) {
      throw new NotFoundException();
    }

    const team = this.em.getReference('Team', teamId);

    wrap(user).assign({ team });

    await this.em.flush();

    return user;
  }

  async update(id: string, user: UpdateUserDto) {
    const exisitingUser = await this.userRepository.findOne({ id });

    if (!exisitingUser) {
      throw new NotFoundException();
    }

    wrap(exisitingUser).assign(user);

    await this.em.flush();

    return exisitingUser;
  }

  async remove(id: string) {
    const user = await this.userRepository.findOne({ id });

    if (!user) {
      throw new NotFoundException();
    }

    await this.em.remove(user).flush();

    return true;
  }
}

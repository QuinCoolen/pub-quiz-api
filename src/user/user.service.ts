import { EntityManager, wrap } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import argon2 from 'argon2';
import { SignJWT } from 'jose';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserRepository } from './user.repository';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: UserRepository,
    private readonly em: EntityManager,
    private configService: ConfigService,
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

  async findOne(loginUserDto: LoginUserDto) {
    const user = await this.userRepository.findOne({
      username: loginUserDto.username,
    });

    if (!user) {
      throw new NotFoundException();
    }

    const match = await argon2.verify(user.password, loginUserDto.password);

    if (!match) {
      throw new UnauthorizedException();
    }

    return user;
  }

  async findAll() {
    return this.userRepository.findAll();
  }

  async findById(id: string) {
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

  generateJWT(user: User) {
    const rawJWTSecret = this.configService.get<string>('JWT_SECRET');

    if (!rawJWTSecret) {
      throw new Error('JWT_SECRET environment variable is not configured');
    }

    const jwtSecret = new TextEncoder().encode(rawJWTSecret);

    return new SignJWT({
      token_type: 'access',
      sub: user.id,
      team: user.team,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('1d')
      .sign(jwtSecret);
  }
}

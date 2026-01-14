import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { Team } from './entities/team.entity';
import { TeamController } from './team.controller';
import { TeamService } from './team.service';

@Module({
  imports: [MikroOrmModule.forFeature({ entities: [Team] })],
  controllers: [TeamController],
  providers: [TeamService],
})
export class TeamModule {}

import { Migration } from '@mikro-orm/migrations';

export class Migration20260114095708 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "team" ("id" uuid not null default gen_random_uuid(), "created_at" timestamptz not null, "updated_at" timestamptz not null, "slug" varchar(255) not null, "name" varchar(255) not null, "color" varchar(255) not null, "logo" varchar(255) null, constraint "team_pkey" primary key ("id"));`);
    this.addSql(`alter table "team" add constraint "team_slug_unique" unique ("slug");`);

    this.addSql(`create table "user" ("id" uuid not null default gen_random_uuid(), "created_at" timestamptz not null, "updated_at" timestamptz not null, "username" varchar(255) not null, "password" varchar(255) not null, "team_id" uuid not null, constraint "user_pkey" primary key ("id"));`);

    this.addSql(`alter table "user" add constraint "user_team_id_foreign" foreign key ("team_id") references "team" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "user" drop constraint "user_team_id_foreign";`);

    this.addSql(`drop table if exists "team" cascade;`);

    this.addSql(`drop table if exists "user" cascade;`);
  }

}

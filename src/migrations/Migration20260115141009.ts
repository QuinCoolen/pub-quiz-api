import { Migration } from '@mikro-orm/migrations';

export class Migration20260115141009 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "user" drop constraint "user_team_id_foreign";`);

    this.addSql(`alter table "team" alter column "color" type varchar(255) using ("color"::varchar(255));`);
    this.addSql(`alter table "team" alter column "color" set default '#FFFFFF';`);
    this.addSql(`alter table "team" alter column "logo" type varchar(255) using ("logo"::varchar(255));`);
    this.addSql(`alter table "team" alter column "logo" set default 'images/placeholder.png';`);
    this.addSql(`alter table "team" alter column "logo" set not null;`);

    this.addSql(`alter table "user" alter column "team_id" drop default;`);
    this.addSql(`alter table "user" alter column "team_id" type uuid using ("team_id"::text::uuid);`);
    this.addSql(`alter table "user" alter column "team_id" drop not null;`);
    this.addSql(`alter table "user" add constraint "user_team_id_foreign" foreign key ("team_id") references "team" ("id") on update cascade on delete set null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "user" drop constraint "user_team_id_foreign";`);

    this.addSql(`alter table "team" alter column "color" drop default;`);
    this.addSql(`alter table "team" alter column "color" type varchar(255) using ("color"::varchar(255));`);
    this.addSql(`alter table "team" alter column "logo" drop default;`);
    this.addSql(`alter table "team" alter column "logo" type varchar(255) using ("logo"::varchar(255));`);
    this.addSql(`alter table "team" alter column "logo" drop not null;`);

    this.addSql(`alter table "user" alter column "team_id" drop default;`);
    this.addSql(`alter table "user" alter column "team_id" type uuid using ("team_id"::text::uuid);`);
    this.addSql(`alter table "user" alter column "team_id" set not null;`);
    this.addSql(`alter table "user" add constraint "user_team_id_foreign" foreign key ("team_id") references "team" ("id") on update cascade;`);
  }

}

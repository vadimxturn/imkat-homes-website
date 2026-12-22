import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "created" varchar;
  ALTER TABLE "projects" ADD COLUMN "search_title" varchar;
  ALTER TABLE "projects" ADD COLUMN "search_description" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_created" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_search_title" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_search_description" varchar;
  ALTER TABLE "events" ADD COLUMN "created" varchar;
  ALTER TABLE "events" ADD COLUMN "search_title" varchar;
  ALTER TABLE "events" ADD COLUMN "search_description" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_created" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_search_title" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_search_description" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "created";
  ALTER TABLE "projects" DROP COLUMN "search_title";
  ALTER TABLE "projects" DROP COLUMN "search_description";
  ALTER TABLE "_projects_v" DROP COLUMN "version_created";
  ALTER TABLE "_projects_v" DROP COLUMN "version_search_title";
  ALTER TABLE "_projects_v" DROP COLUMN "version_search_description";
  ALTER TABLE "events" DROP COLUMN "created";
  ALTER TABLE "events" DROP COLUMN "search_title";
  ALTER TABLE "events" DROP COLUMN "search_description";
  ALTER TABLE "_events_v" DROP COLUMN "version_created";
  ALTER TABLE "_events_v" DROP COLUMN "version_search_title";
  ALTER TABLE "_events_v" DROP COLUMN "version_search_description";`)
}

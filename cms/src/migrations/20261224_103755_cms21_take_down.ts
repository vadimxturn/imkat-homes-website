import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "hidden" boolean;
  ALTER TABLE "_projects_v" ADD COLUMN "version_hidden" boolean;
  ALTER TABLE "events" ADD COLUMN "hidden" boolean;
  ALTER TABLE "_events_v" ADD COLUMN "version_hidden" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "hidden";
  ALTER TABLE "_projects_v" DROP COLUMN "version_hidden";
  ALTER TABLE "events" DROP COLUMN "hidden";
  ALTER TABLE "_events_v" DROP COLUMN "version_hidden";`)
}

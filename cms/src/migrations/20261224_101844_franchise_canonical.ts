import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "franchise_pages" DROP COLUMN "canonical";
  ALTER TABLE "_franchise_pages_v" DROP COLUMN "version_canonical";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "franchise_pages" ADD COLUMN "canonical" varchar;
  ALTER TABLE "_franchise_pages_v" ADD COLUMN "version_canonical" varchar;`)
}

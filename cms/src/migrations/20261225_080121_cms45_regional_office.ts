import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_client_city_office" AS ENUM('sacramento', 'walnut-creek', 'bay-area', 'san-jose', 'stockton', 'reno');
  CREATE TYPE "public"."enum__client_city_v_version_office" AS ENUM('sacramento', 'walnut-creek', 'bay-area', 'san-jose', 'stockton', 'reno');
  ALTER TABLE "client_city" ADD COLUMN "office" "enum_client_city_office";
  ALTER TABLE "_client_city_v" ADD COLUMN "version_office" "enum__client_city_v_version_office";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "client_city" DROP COLUMN "office";
  ALTER TABLE "_client_city_v" DROP COLUMN "version_office";
  DROP TYPE "public"."enum_client_city_office";
  DROP TYPE "public"."enum__client_city_v_version_office";`)
}

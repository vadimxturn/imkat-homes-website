import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   -- the users' franchises move to a relationship with the new Franchises collection (next migration): kept here meanwhile
  CREATE TABLE "_cms6_users_sites" AS SELECT "parent_id", "order", "value"::text AS "value" FROM "users_sites";
  ALTER TABLE "users_sites" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "users_sites" CASCADE;
  ALTER TABLE "client_city" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_client_city_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "city" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_city_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "seo_pages" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_seo_pages_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "projects" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_projects_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "events" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_events_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "models" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_models_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  ALTER TABLE "posts" ALTER COLUMN "franchise" SET DATA TYPE varchar;
  ALTER TABLE "_posts_v" ALTER COLUMN "version_franchise" SET DATA TYPE varchar;
  DROP TYPE "public"."enum_client_city_franchise";
  DROP TYPE "public"."enum__client_city_v_version_franchise";
  DROP TYPE "public"."enum_city_franchise";
  DROP TYPE "public"."enum__city_v_version_franchise";
  DROP TYPE "public"."enum_seo_pages_franchise";
  DROP TYPE "public"."enum__seo_pages_v_version_franchise";
  DROP TYPE "public"."enum_projects_franchise";
  DROP TYPE "public"."enum__projects_v_version_franchise";
  DROP TYPE "public"."enum_events_franchise";
  DROP TYPE "public"."enum__events_v_version_franchise";
  DROP TYPE "public"."enum_models_franchise";
  DROP TYPE "public"."enum__models_v_version_franchise";
  DROP TYPE "public"."enum_posts_franchise";
  DROP TYPE "public"."enum__posts_v_version_franchise";
  DROP TYPE "public"."enum_users_sites";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_client_city_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__client_city_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_city_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__city_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_seo_pages_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__seo_pages_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_projects_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__projects_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_events_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__events_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_models_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__models_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_posts_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum__posts_v_version_franchise" AS ENUM('main', 'reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TYPE "public"."enum_users_sites" AS ENUM('reno', 'sacramento', 'bay-area', 'walnut-creek', 'san-jose');
  CREATE TABLE "users_sites" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_sites",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "client_city" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_client_city_franchise" USING "franchise"::"public"."enum_client_city_franchise";
  ALTER TABLE "_client_city_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__client_city_v_version_franchise" USING "version_franchise"::"public"."enum__client_city_v_version_franchise";
  ALTER TABLE "city" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_city_franchise" USING "franchise"::"public"."enum_city_franchise";
  ALTER TABLE "_city_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__city_v_version_franchise" USING "version_franchise"::"public"."enum__city_v_version_franchise";
  ALTER TABLE "seo_pages" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_seo_pages_franchise" USING "franchise"::"public"."enum_seo_pages_franchise";
  ALTER TABLE "_seo_pages_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__seo_pages_v_version_franchise" USING "version_franchise"::"public"."enum__seo_pages_v_version_franchise";
  ALTER TABLE "projects" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_projects_franchise" USING "franchise"::"public"."enum_projects_franchise";
  ALTER TABLE "_projects_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__projects_v_version_franchise" USING "version_franchise"::"public"."enum__projects_v_version_franchise";
  ALTER TABLE "events" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_events_franchise" USING "franchise"::"public"."enum_events_franchise";
  ALTER TABLE "_events_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__events_v_version_franchise" USING "version_franchise"::"public"."enum__events_v_version_franchise";
  ALTER TABLE "models" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_models_franchise" USING "franchise"::"public"."enum_models_franchise";
  ALTER TABLE "_models_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__models_v_version_franchise" USING "version_franchise"::"public"."enum__models_v_version_franchise";
  ALTER TABLE "posts" ALTER COLUMN "franchise" SET DATA TYPE "public"."enum_posts_franchise" USING "franchise"::"public"."enum_posts_franchise";
  ALTER TABLE "_posts_v" ALTER COLUMN "version_franchise" SET DATA TYPE "public"."enum__posts_v_version_franchise" USING "version_franchise"::"public"."enum__posts_v_version_franchise";
  ALTER TABLE "users_sites" ADD CONSTRAINT "users_sites_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sites_order_idx" ON "users_sites" USING btree ("order");
  CREATE INDEX "users_sites_parent_idx" ON "users_sites" USING btree ("parent_id");`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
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
  
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'franchise_admin'::text;
  -- old roles (docs/cms-franchise-plan.md): admin -> super admin; seo -> SEO editor of all five franchises;
  -- editor and author -> franchise admin with no franchise, until a super admin gives them one
  UPDATE "users" SET "role" = CASE "role" WHEN 'admin' THEN 'super_admin' WHEN 'seo' THEN 'seo_editor' ELSE 'franchise_admin' END;
  DROP TYPE "public"."enum_users_role";
  CREATE TYPE "public"."enum_users_role" AS ENUM('super_admin', 'franchise_admin', 'seo_editor');
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'franchise_admin'::"public"."enum_users_role";
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."enum_users_role" USING "role"::"public"."enum_users_role";
  ALTER TABLE "client_city" ADD COLUMN "franchise" "enum_client_city_franchise";
  ALTER TABLE "_client_city_v" ADD COLUMN "version_franchise" "enum__client_city_v_version_franchise";
  ALTER TABLE "city" ADD COLUMN "franchise" "enum_city_franchise";
  ALTER TABLE "_city_v" ADD COLUMN "version_franchise" "enum__city_v_version_franchise";
  ALTER TABLE "seo_pages" ADD COLUMN "franchise" "enum_seo_pages_franchise";
  ALTER TABLE "_seo_pages_v" ADD COLUMN "version_franchise" "enum__seo_pages_v_version_franchise";
  ALTER TABLE "projects" ADD COLUMN "franchise" "enum_projects_franchise";
  ALTER TABLE "_projects_v" ADD COLUMN "version_franchise" "enum__projects_v_version_franchise";
  ALTER TABLE "events" ADD COLUMN "franchise" "enum_events_franchise";
  ALTER TABLE "_events_v" ADD COLUMN "version_franchise" "enum__events_v_version_franchise";
  ALTER TABLE "models" ADD COLUMN "franchise" "enum_models_franchise";
  ALTER TABLE "_models_v" ADD COLUMN "version_franchise" "enum__models_v_version_franchise";
  ALTER TABLE "posts" ADD COLUMN "franchise" "enum_posts_franchise";
  ALTER TABLE "_posts_v" ADD COLUMN "version_franchise" "enum__posts_v_version_franchise";
  UPDATE "city" SET "franchise" = (CASE WHEN "path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum_city_franchise";
  UPDATE "_city_v" SET "version_franchise" = (CASE WHEN "version_path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("version_path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum__city_v_version_franchise";
  UPDATE "client_city" SET "franchise" = (CASE WHEN "path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum_client_city_franchise";
  UPDATE "_client_city_v" SET "version_franchise" = (CASE WHEN "version_path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("version_path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum__client_city_v_version_franchise";
  UPDATE "seo_pages" SET "franchise" = (CASE WHEN "path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum_seo_pages_franchise";
  UPDATE "_seo_pages_v" SET "version_franchise" = (CASE WHEN "version_path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("version_path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum__seo_pages_v_version_franchise";
  UPDATE "posts" SET "franchise" = (CASE WHEN "path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum_posts_franchise";
  UPDATE "_posts_v" SET "version_franchise" = (CASE WHEN "version_path" ~ '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)' THEN substring("version_path" from '^/(reno|sacramento|bay-area|walnut-creek|san-jose)(/|$)') ELSE 'main' END)::"enum__posts_v_version_franchise";
  UPDATE "projects" SET "franchise" = (CASE WHEN "site" = 'reno' THEN 'reno' ELSE 'main' END)::"enum_projects_franchise";
  UPDATE "_projects_v" SET "version_franchise" = (CASE WHEN "version_site" = 'reno' THEN 'reno' ELSE 'main' END)::"enum__projects_v_version_franchise";
  UPDATE "events" SET "franchise" = (CASE WHEN "site" = 'reno' THEN 'reno' ELSE 'main' END)::"enum_events_franchise";
  UPDATE "_events_v" SET "version_franchise" = (CASE WHEN "version_site" = 'reno' THEN 'reno' ELSE 'main' END)::"enum__events_v_version_franchise";
  UPDATE "models" SET "franchise" = 'main';
  UPDATE "_models_v" SET "version_franchise" = 'main';
  INSERT INTO "users_sites" ("order", "parent_id", "value")
    SELECT s.n, u.id, s.v::"enum_users_sites" FROM "users" u
    CROSS JOIN (VALUES (1, 'reno'), (2, 'sacramento'), (3, 'bay-area'), (4, 'walnut-creek'), (5, 'san-jose')) AS s(n, v)
    WHERE u.role = 'seo_editor';
  ALTER TABLE "users_sites" ADD CONSTRAINT "users_sites_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sites_order_idx" ON "users_sites" USING btree ("order");
  CREATE INDEX "users_sites_parent_idx" ON "users_sites" USING btree ("parent_id");
  CREATE INDEX "client_city_franchise_idx" ON "client_city" USING btree ("franchise");
  CREATE INDEX "_client_city_v_version_version_franchise_idx" ON "_client_city_v" USING btree ("version_franchise");
  CREATE INDEX "city_franchise_idx" ON "city" USING btree ("franchise");
  CREATE INDEX "_city_v_version_version_franchise_idx" ON "_city_v" USING btree ("version_franchise");
  CREATE INDEX "seo_pages_franchise_idx" ON "seo_pages" USING btree ("franchise");
  CREATE INDEX "_seo_pages_v_version_version_franchise_idx" ON "_seo_pages_v" USING btree ("version_franchise");
  CREATE INDEX "projects_franchise_idx" ON "projects" USING btree ("franchise");
  CREATE INDEX "_projects_v_version_version_franchise_idx" ON "_projects_v" USING btree ("version_franchise");
  CREATE INDEX "events_franchise_idx" ON "events" USING btree ("franchise");
  CREATE INDEX "_events_v_version_version_franchise_idx" ON "_events_v" USING btree ("version_franchise");
  CREATE INDEX "models_franchise_idx" ON "models" USING btree ("franchise");
  CREATE INDEX "_models_v_version_version_franchise_idx" ON "_models_v" USING btree ("version_franchise");
  CREATE INDEX "posts_franchise_idx" ON "posts" USING btree ("franchise");
  CREATE INDEX "_posts_v_version_version_franchise_idx" ON "_posts_v" USING btree ("version_franchise");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users_sites" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "users_sites" CASCADE;
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'author'::text;
  UPDATE "users" SET "role" = CASE "role" WHEN 'super_admin' THEN 'admin' WHEN 'seo_editor' THEN 'seo' ELSE 'editor' END;
  DROP TYPE "public"."enum_users_role";
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'seo', 'author');
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'author'::"public"."enum_users_role";
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."enum_users_role" USING "role"::"public"."enum_users_role";
  DROP INDEX "client_city_franchise_idx";
  DROP INDEX "_client_city_v_version_version_franchise_idx";
  DROP INDEX "city_franchise_idx";
  DROP INDEX "_city_v_version_version_franchise_idx";
  DROP INDEX "seo_pages_franchise_idx";
  DROP INDEX "_seo_pages_v_version_version_franchise_idx";
  DROP INDEX "projects_franchise_idx";
  DROP INDEX "_projects_v_version_version_franchise_idx";
  DROP INDEX "events_franchise_idx";
  DROP INDEX "_events_v_version_version_franchise_idx";
  DROP INDEX "models_franchise_idx";
  DROP INDEX "_models_v_version_version_franchise_idx";
  DROP INDEX "posts_franchise_idx";
  DROP INDEX "_posts_v_version_version_franchise_idx";
  ALTER TABLE "client_city" DROP COLUMN "franchise";
  ALTER TABLE "_client_city_v" DROP COLUMN "version_franchise";
  ALTER TABLE "city" DROP COLUMN "franchise";
  ALTER TABLE "_city_v" DROP COLUMN "version_franchise";
  ALTER TABLE "seo_pages" DROP COLUMN "franchise";
  ALTER TABLE "_seo_pages_v" DROP COLUMN "version_franchise";
  ALTER TABLE "projects" DROP COLUMN "franchise";
  ALTER TABLE "_projects_v" DROP COLUMN "version_franchise";
  ALTER TABLE "events" DROP COLUMN "franchise";
  ALTER TABLE "_events_v" DROP COLUMN "version_franchise";
  ALTER TABLE "models" DROP COLUMN "franchise";
  ALTER TABLE "_models_v" DROP COLUMN "version_franchise";
  ALTER TABLE "posts" DROP COLUMN "franchise";
  ALTER TABLE "_posts_v" DROP COLUMN "version_franchise";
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

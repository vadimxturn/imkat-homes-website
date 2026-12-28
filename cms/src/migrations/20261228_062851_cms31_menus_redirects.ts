import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_menu_main_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__menu_main_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_menu_reno_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__menu_reno_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__redirects_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "menu_main" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_sha" varchar,
  	"source" varchar,
  	"values" jsonb,
  	"_status" "enum_menu_main_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_menu_main_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_file_sha" varchar,
  	"version_source" varchar,
  	"version_values" jsonb,
  	"version__status" "enum__menu_main_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "menu_reno" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_sha" varchar,
  	"source" varchar,
  	"values" jsonb,
  	"_status" "enum_menu_reno_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_menu_reno_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_file_sha" varchar,
  	"version_source" varchar,
  	"version_values" jsonb,
  	"version__status" "enum__menu_reno_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "redirects_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from" varchar,
  	"to" varchar
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_sha" varchar,
  	"source" varchar,
  	"_status" "enum_redirects_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_redirects_v_version_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar,
  	"to" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_redirects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_file_sha" varchar,
  	"version_source" varchar,
  	"version__status" "enum__redirects_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "redirects_list" ADD CONSTRAINT "redirects_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_version_list" ADD CONSTRAINT "_redirects_v_version_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "menu_main__status_idx" ON "menu_main" USING btree ("_status");
  CREATE INDEX "_menu_main_v_version_version__status_idx" ON "_menu_main_v" USING btree ("version__status");
  CREATE INDEX "_menu_main_v_created_at_idx" ON "_menu_main_v" USING btree ("created_at");
  CREATE INDEX "_menu_main_v_updated_at_idx" ON "_menu_main_v" USING btree ("updated_at");
  CREATE INDEX "_menu_main_v_latest_idx" ON "_menu_main_v" USING btree ("latest");
  CREATE INDEX "menu_reno__status_idx" ON "menu_reno" USING btree ("_status");
  CREATE INDEX "_menu_reno_v_version_version__status_idx" ON "_menu_reno_v" USING btree ("version__status");
  CREATE INDEX "_menu_reno_v_created_at_idx" ON "_menu_reno_v" USING btree ("created_at");
  CREATE INDEX "_menu_reno_v_updated_at_idx" ON "_menu_reno_v" USING btree ("updated_at");
  CREATE INDEX "_menu_reno_v_latest_idx" ON "_menu_reno_v" USING btree ("latest");
  CREATE INDEX "redirects_list_order_idx" ON "redirects_list" USING btree ("_order");
  CREATE INDEX "redirects_list_parent_id_idx" ON "redirects_list" USING btree ("_parent_id");
  CREATE INDEX "redirects__status_idx" ON "redirects" USING btree ("_status");
  CREATE INDEX "_redirects_v_version_list_order_idx" ON "_redirects_v_version_list" USING btree ("_order");
  CREATE INDEX "_redirects_v_version_list_parent_id_idx" ON "_redirects_v_version_list" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_version_version__status_idx" ON "_redirects_v" USING btree ("version__status");
  CREATE INDEX "_redirects_v_created_at_idx" ON "_redirects_v" USING btree ("created_at");
  CREATE INDEX "_redirects_v_updated_at_idx" ON "_redirects_v" USING btree ("updated_at");
  CREATE INDEX "_redirects_v_latest_idx" ON "_redirects_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "menu_main" CASCADE;
  DROP TABLE "_menu_main_v" CASCADE;
  DROP TABLE "menu_reno" CASCADE;
  DROP TABLE "_menu_reno_v" CASCADE;
  DROP TABLE "redirects_list" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "_redirects_v_version_list" CASCADE;
  DROP TABLE "_redirects_v" CASCADE;
  DROP TYPE "public"."enum_menu_main_status";
  DROP TYPE "public"."enum__menu_main_v_version_status";
  DROP TYPE "public"."enum_menu_reno_status";
  DROP TYPE "public"."enum__menu_reno_v_version_status";
  DROP TYPE "public"."enum_redirects_status";
  DROP TYPE "public"."enum__redirects_v_version_status";`)
}

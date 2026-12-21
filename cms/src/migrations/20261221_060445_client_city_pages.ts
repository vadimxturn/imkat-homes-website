import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_client_city_source" AS ENUM('main', 'office', 'reno');
  CREATE TYPE "public"."enum_client_city_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__client_city_v_version_source" AS ENUM('main', 'office', 'reno');
  CREATE TYPE "public"."enum__client_city_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "client_city_hero_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "client_city_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "client_city_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "client_city_nearby" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "client_city" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"file_sha" varchar,
  	"keys" varchar,
  	"source" "enum_client_city_source",
  	"path" varchar,
  	"name" varchar,
  	"county" varchar,
  	"region" varchar,
  	"title" varchar,
  	"description" varchar,
  	"h_hero" varchar,
  	"intro" varchar,
  	"hero_media_id" integer,
  	"hero" varchar,
  	"hero_alt" varchar,
  	"h_trusted" varchar,
  	"trusted" varchar,
  	"h_rules" varchar,
  	"regulations" varchar,
  	"rules" varchar,
  	"h_areas" varchar,
  	"areas" varchar,
  	"h_options" varchar,
  	"options_lead" varchar,
  	"opt_detached" varchar,
  	"opt_attached" varchar,
  	"opt_garage" varchar,
  	"h_estimate" varchar,
  	"estimate" varchar,
  	"h_process" varchar,
  	"process" varchar,
  	"h_reasons" varchar,
  	"reasons" varchar,
  	"projects_text" varchar,
  	"h_cta" varchar,
  	"cta" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_client_city_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_client_city_v_version_hero_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_client_city_v_version_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_client_city_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_client_city_v_version_nearby" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_client_city_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" varchar,
  	"version_file_sha" varchar,
  	"version_keys" varchar,
  	"version_source" "enum__client_city_v_version_source",
  	"version_path" varchar,
  	"version_name" varchar,
  	"version_county" varchar,
  	"version_region" varchar,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_h_hero" varchar,
  	"version_intro" varchar,
  	"version_hero_media_id" integer,
  	"version_hero" varchar,
  	"version_hero_alt" varchar,
  	"version_h_trusted" varchar,
  	"version_trusted" varchar,
  	"version_h_rules" varchar,
  	"version_regulations" varchar,
  	"version_rules" varchar,
  	"version_h_areas" varchar,
  	"version_areas" varchar,
  	"version_h_options" varchar,
  	"version_options_lead" varchar,
  	"version_opt_detached" varchar,
  	"version_opt_attached" varchar,
  	"version_opt_garage" varchar,
  	"version_h_estimate" varchar,
  	"version_estimate" varchar,
  	"version_h_process" varchar,
  	"version_process" varchar,
  	"version_h_reasons" varchar,
  	"version_reasons" varchar,
  	"version_projects_text" varchar,
  	"version_h_cta" varchar,
  	"version_cta" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__client_city_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "client_city_id" integer;
  ALTER TABLE "client_city_hero_checks" ADD CONSTRAINT "client_city_hero_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."client_city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "client_city_options" ADD CONSTRAINT "client_city_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."client_city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "client_city_stats" ADD CONSTRAINT "client_city_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."client_city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "client_city_nearby" ADD CONSTRAINT "client_city_nearby_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."client_city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "client_city" ADD CONSTRAINT "client_city_hero_media_id_media_id_fk" FOREIGN KEY ("hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_client_city_v_version_hero_checks" ADD CONSTRAINT "_client_city_v_version_hero_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_client_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_client_city_v_version_options" ADD CONSTRAINT "_client_city_v_version_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_client_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_client_city_v_version_stats" ADD CONSTRAINT "_client_city_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_client_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_client_city_v_version_nearby" ADD CONSTRAINT "_client_city_v_version_nearby_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_client_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_client_city_v" ADD CONSTRAINT "_client_city_v_parent_id_client_city_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."client_city"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_client_city_v" ADD CONSTRAINT "_client_city_v_version_hero_media_id_media_id_fk" FOREIGN KEY ("version_hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "client_city_hero_checks_order_idx" ON "client_city_hero_checks" USING btree ("_order");
  CREATE INDEX "client_city_hero_checks_parent_id_idx" ON "client_city_hero_checks" USING btree ("_parent_id");
  CREATE INDEX "client_city_options_order_idx" ON "client_city_options" USING btree ("_order");
  CREATE INDEX "client_city_options_parent_id_idx" ON "client_city_options" USING btree ("_parent_id");
  CREATE INDEX "client_city_stats_order_idx" ON "client_city_stats" USING btree ("_order");
  CREATE INDEX "client_city_stats_parent_id_idx" ON "client_city_stats" USING btree ("_parent_id");
  CREATE INDEX "client_city_nearby_order_idx" ON "client_city_nearby" USING btree ("_order");
  CREATE INDEX "client_city_nearby_parent_id_idx" ON "client_city_nearby" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "client_city_key_idx" ON "client_city" USING btree ("key");
  CREATE INDEX "client_city_hero_media_idx" ON "client_city" USING btree ("hero_media_id");
  CREATE INDEX "client_city_updated_at_idx" ON "client_city" USING btree ("updated_at");
  CREATE INDEX "client_city_created_at_idx" ON "client_city" USING btree ("created_at");
  CREATE INDEX "client_city__status_idx" ON "client_city" USING btree ("_status");
  CREATE INDEX "_client_city_v_version_hero_checks_order_idx" ON "_client_city_v_version_hero_checks" USING btree ("_order");
  CREATE INDEX "_client_city_v_version_hero_checks_parent_id_idx" ON "_client_city_v_version_hero_checks" USING btree ("_parent_id");
  CREATE INDEX "_client_city_v_version_options_order_idx" ON "_client_city_v_version_options" USING btree ("_order");
  CREATE INDEX "_client_city_v_version_options_parent_id_idx" ON "_client_city_v_version_options" USING btree ("_parent_id");
  CREATE INDEX "_client_city_v_version_stats_order_idx" ON "_client_city_v_version_stats" USING btree ("_order");
  CREATE INDEX "_client_city_v_version_stats_parent_id_idx" ON "_client_city_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_client_city_v_version_nearby_order_idx" ON "_client_city_v_version_nearby" USING btree ("_order");
  CREATE INDEX "_client_city_v_version_nearby_parent_id_idx" ON "_client_city_v_version_nearby" USING btree ("_parent_id");
  CREATE INDEX "_client_city_v_parent_idx" ON "_client_city_v" USING btree ("parent_id");
  CREATE INDEX "_client_city_v_version_version_key_idx" ON "_client_city_v" USING btree ("version_key");
  CREATE INDEX "_client_city_v_version_version_hero_media_idx" ON "_client_city_v" USING btree ("version_hero_media_id");
  CREATE INDEX "_client_city_v_version_version_updated_at_idx" ON "_client_city_v" USING btree ("version_updated_at");
  CREATE INDEX "_client_city_v_version_version_created_at_idx" ON "_client_city_v" USING btree ("version_created_at");
  CREATE INDEX "_client_city_v_version_version__status_idx" ON "_client_city_v" USING btree ("version__status");
  CREATE INDEX "_client_city_v_created_at_idx" ON "_client_city_v" USING btree ("created_at");
  CREATE INDEX "_client_city_v_updated_at_idx" ON "_client_city_v" USING btree ("updated_at");
  CREATE INDEX "_client_city_v_latest_idx" ON "_client_city_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_client_city_pages_fk" FOREIGN KEY ("client_city_id") REFERENCES "public"."client_city"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_client_city_id_idx" ON "payload_locked_documents_rels" USING btree ("client_city_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "client_city_hero_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "client_city_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "client_city_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "client_city_nearby" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "client_city" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_client_city_v_version_hero_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_client_city_v_version_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_client_city_v_version_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_client_city_v_version_nearby" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_client_city_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "client_city_hero_checks" CASCADE;
  DROP TABLE "client_city_options" CASCADE;
  DROP TABLE "client_city_stats" CASCADE;
  DROP TABLE "client_city_nearby" CASCADE;
  DROP TABLE "client_city" CASCADE;
  DROP TABLE "_client_city_v_version_hero_checks" CASCADE;
  DROP TABLE "_client_city_v_version_options" CASCADE;
  DROP TABLE "_client_city_v_version_stats" CASCADE;
  DROP TABLE "_client_city_v_version_nearby" CASCADE;
  DROP TABLE "_client_city_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_client_city_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_client_city_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "client_city_id";
  DROP TYPE "public"."enum_client_city_source";
  DROP TYPE "public"."enum_client_city_status";
  DROP TYPE "public"."enum__client_city_v_version_source";
  DROP TYPE "public"."enum__client_city_v_version_status";`)
}

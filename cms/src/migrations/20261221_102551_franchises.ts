import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_franchises_kind" AS ENUM('office', 'own');
  CREATE TYPE "public"."enum_franchises_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__franchises_v_version_kind" AS ENUM('office', 'own');
  CREATE TYPE "public"."enum__franchises_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_franchise_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__franchise_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "franchises_area_served" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "franchises" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"county" varchar,
  	"address_street_address" varchar,
  	"address_address_locality" varchar,
  	"address_address_region" varchar,
  	"address_postal_code" varchar,
  	"address_address_country" varchar DEFAULT 'US',
  	"directions" varchar,
  	"copy_from_id" varchar,
  	"hidden" boolean,
  	"kind" "enum_franchises_kind" DEFAULT 'office',
  	"page_count" numeric,
  	"file" varchar,
  	"file_sha" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_franchises_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_franchises_v_version_area_served" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchises_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version_name" varchar,
  	"version_phone" varchar,
  	"version_county" varchar,
  	"version_address_street_address" varchar,
  	"version_address_address_locality" varchar,
  	"version_address_address_region" varchar,
  	"version_address_postal_code" varchar,
  	"version_address_address_country" varchar DEFAULT 'US',
  	"version_directions" varchar,
  	"version_copy_from_id" varchar,
  	"version_hidden" boolean,
  	"version_kind" "enum__franchises_v_version_kind" DEFAULT 'office',
  	"version_page_count" numeric,
  	"version_file" varchar,
  	"version_file_sha" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__franchises_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "franchise_pages_lines_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "franchise_pages_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from" varchar,
  	"to" varchar,
  	"is_list" boolean
  );
  
  CREATE TABLE "franchise_pages_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "franchise_pages_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "franchise_pages_regions_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "franchise_pages_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "franchise_pages_city_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "franchise_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"path" varchar,
  	"main_path" varchar,
  	"parts" varchar,
  	"file_sha" varchar,
  	"title" varchar,
  	"description" varchar,
  	"canonical" varchar,
  	"robots" varchar,
  	"offer_eyebrow" varchar,
  	"offer_cta" varchar,
  	"offer_title" varchar,
  	"offer_text" varchar,
  	"faq_head_title" varchar,
  	"faq_head_text" varchar,
  	"areas_head_title" varchar,
  	"areas_head_text" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_franchise_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_franchise_pages_v_version_lines_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar,
  	"to" varchar,
  	"is_list" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_regions_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v_version_city_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_franchise_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_path" varchar,
  	"version_main_path" varchar,
  	"version_parts" varchar,
  	"version_file_sha" varchar,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_canonical" varchar,
  	"version_robots" varchar,
  	"version_offer_eyebrow" varchar,
  	"version_offer_cta" varchar,
  	"version_offer_title" varchar,
  	"version_offer_text" varchar,
  	"version_faq_head_title" varchar,
  	"version_faq_head_text" varchar,
  	"version_areas_head_title" varchar,
  	"version_areas_head_text" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__franchise_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "users_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"franchises_id" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "franchises_id" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "franchise_pages_id" integer;
  ALTER TABLE "franchises_area_served" ADD CONSTRAINT "franchises_area_served_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchises"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchises" ADD CONSTRAINT "franchises_copy_from_id_franchises_id_fk" FOREIGN KEY ("copy_from_id") REFERENCES "public"."franchises"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_franchises_v_version_area_served" ADD CONSTRAINT "_franchises_v_version_area_served_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchises_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchises_v" ADD CONSTRAINT "_franchises_v_parent_id_franchises_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."franchises"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_franchises_v" ADD CONSTRAINT "_franchises_v_version_copy_from_id_franchises_id_fk" FOREIGN KEY ("version_copy_from_id") REFERENCES "public"."franchises"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "franchise_pages_lines_list" ADD CONSTRAINT "franchise_pages_lines_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_lines" ADD CONSTRAINT "franchise_pages_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_faq" ADD CONSTRAINT "franchise_pages_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_cities" ADD CONSTRAINT "franchise_pages_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_regions_cities" ADD CONSTRAINT "franchise_pages_regions_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages_regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_regions" ADD CONSTRAINT "franchise_pages_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "franchise_pages_city_cards" ADD CONSTRAINT "franchise_pages_city_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_lines_list" ADD CONSTRAINT "_franchise_pages_v_version_lines_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v_version_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_lines" ADD CONSTRAINT "_franchise_pages_v_version_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_faq" ADD CONSTRAINT "_franchise_pages_v_version_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_cities" ADD CONSTRAINT "_franchise_pages_v_version_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_regions_cities" ADD CONSTRAINT "_franchise_pages_v_version_regions_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v_version_regions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_regions" ADD CONSTRAINT "_franchise_pages_v_version_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v_version_city_cards" ADD CONSTRAINT "_franchise_pages_v_version_city_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_franchise_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_franchise_pages_v" ADD CONSTRAINT "_franchise_pages_v_parent_id_franchise_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."franchise_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_franchises_fk" FOREIGN KEY ("franchises_id") REFERENCES "public"."franchises"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "franchises_area_served_order_idx" ON "franchises_area_served" USING btree ("_order");
  CREATE INDEX "franchises_area_served_parent_id_idx" ON "franchises_area_served" USING btree ("_parent_id");
  CREATE INDEX "franchises_copy_from_idx" ON "franchises" USING btree ("copy_from_id");
  CREATE INDEX "franchises_updated_at_idx" ON "franchises" USING btree ("updated_at");
  CREATE INDEX "franchises_created_at_idx" ON "franchises" USING btree ("created_at");
  CREATE INDEX "franchises__status_idx" ON "franchises" USING btree ("_status");
  CREATE INDEX "_franchises_v_version_area_served_order_idx" ON "_franchises_v_version_area_served" USING btree ("_order");
  CREATE INDEX "_franchises_v_version_area_served_parent_id_idx" ON "_franchises_v_version_area_served" USING btree ("_parent_id");
  CREATE INDEX "_franchises_v_parent_idx" ON "_franchises_v" USING btree ("parent_id");
  CREATE INDEX "_franchises_v_version_version_copy_from_idx" ON "_franchises_v" USING btree ("version_copy_from_id");
  CREATE INDEX "_franchises_v_version_version_updated_at_idx" ON "_franchises_v" USING btree ("version_updated_at");
  CREATE INDEX "_franchises_v_version_version_created_at_idx" ON "_franchises_v" USING btree ("version_created_at");
  CREATE INDEX "_franchises_v_version_version__status_idx" ON "_franchises_v" USING btree ("version__status");
  CREATE INDEX "_franchises_v_created_at_idx" ON "_franchises_v" USING btree ("created_at");
  CREATE INDEX "_franchises_v_updated_at_idx" ON "_franchises_v" USING btree ("updated_at");
  CREATE INDEX "_franchises_v_latest_idx" ON "_franchises_v" USING btree ("latest");
  CREATE INDEX "franchise_pages_lines_list_order_idx" ON "franchise_pages_lines_list" USING btree ("_order");
  CREATE INDEX "franchise_pages_lines_list_parent_id_idx" ON "franchise_pages_lines_list" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_lines_order_idx" ON "franchise_pages_lines" USING btree ("_order");
  CREATE INDEX "franchise_pages_lines_parent_id_idx" ON "franchise_pages_lines" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_faq_order_idx" ON "franchise_pages_faq" USING btree ("_order");
  CREATE INDEX "franchise_pages_faq_parent_id_idx" ON "franchise_pages_faq" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_cities_order_idx" ON "franchise_pages_cities" USING btree ("_order");
  CREATE INDEX "franchise_pages_cities_parent_id_idx" ON "franchise_pages_cities" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_regions_cities_order_idx" ON "franchise_pages_regions_cities" USING btree ("_order");
  CREATE INDEX "franchise_pages_regions_cities_parent_id_idx" ON "franchise_pages_regions_cities" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_regions_order_idx" ON "franchise_pages_regions" USING btree ("_order");
  CREATE INDEX "franchise_pages_regions_parent_id_idx" ON "franchise_pages_regions" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_city_cards_order_idx" ON "franchise_pages_city_cards" USING btree ("_order");
  CREATE INDEX "franchise_pages_city_cards_parent_id_idx" ON "franchise_pages_city_cards" USING btree ("_parent_id");
  CREATE INDEX "franchise_pages_franchise_idx" ON "franchise_pages" USING btree ("franchise");
  CREATE UNIQUE INDEX "franchise_pages_key_idx" ON "franchise_pages" USING btree ("key");
  CREATE INDEX "franchise_pages_updated_at_idx" ON "franchise_pages" USING btree ("updated_at");
  CREATE INDEX "franchise_pages_created_at_idx" ON "franchise_pages" USING btree ("created_at");
  CREATE INDEX "franchise_pages__status_idx" ON "franchise_pages" USING btree ("_status");
  CREATE INDEX "_franchise_pages_v_version_lines_list_order_idx" ON "_franchise_pages_v_version_lines_list" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_lines_list_parent_id_idx" ON "_franchise_pages_v_version_lines_list" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_lines_order_idx" ON "_franchise_pages_v_version_lines" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_lines_parent_id_idx" ON "_franchise_pages_v_version_lines" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_faq_order_idx" ON "_franchise_pages_v_version_faq" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_faq_parent_id_idx" ON "_franchise_pages_v_version_faq" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_cities_order_idx" ON "_franchise_pages_v_version_cities" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_cities_parent_id_idx" ON "_franchise_pages_v_version_cities" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_regions_cities_order_idx" ON "_franchise_pages_v_version_regions_cities" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_regions_cities_parent_id_idx" ON "_franchise_pages_v_version_regions_cities" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_regions_order_idx" ON "_franchise_pages_v_version_regions" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_regions_parent_id_idx" ON "_franchise_pages_v_version_regions" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_version_city_cards_order_idx" ON "_franchise_pages_v_version_city_cards" USING btree ("_order");
  CREATE INDEX "_franchise_pages_v_version_city_cards_parent_id_idx" ON "_franchise_pages_v_version_city_cards" USING btree ("_parent_id");
  CREATE INDEX "_franchise_pages_v_parent_idx" ON "_franchise_pages_v" USING btree ("parent_id");
  CREATE INDEX "_franchise_pages_v_version_version_franchise_idx" ON "_franchise_pages_v" USING btree ("version_franchise");
  CREATE INDEX "_franchise_pages_v_version_version_key_idx" ON "_franchise_pages_v" USING btree ("version_key");
  CREATE INDEX "_franchise_pages_v_version_version_updated_at_idx" ON "_franchise_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_franchise_pages_v_version_version_created_at_idx" ON "_franchise_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_franchise_pages_v_version_version__status_idx" ON "_franchise_pages_v" USING btree ("version__status");
  CREATE INDEX "_franchise_pages_v_created_at_idx" ON "_franchise_pages_v" USING btree ("created_at");
  CREATE INDEX "_franchise_pages_v_updated_at_idx" ON "_franchise_pages_v" USING btree ("updated_at");
  CREATE INDEX "_franchise_pages_v_latest_idx" ON "_franchise_pages_v" USING btree ("latest");
  CREATE INDEX "users_rels_order_idx" ON "users_rels" USING btree ("order");
  CREATE INDEX "users_rels_parent_idx" ON "users_rels" USING btree ("parent_id");
  CREATE INDEX "users_rels_path_idx" ON "users_rels" USING btree ("path");
  CREATE INDEX "users_rels_franchises_id_idx" ON "users_rels" USING btree ("franchises_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_franchises_fk" FOREIGN KEY ("franchises_id") REFERENCES "public"."franchises"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_franchise_pages_fk" FOREIGN KEY ("franchise_pages_id") REFERENCES "public"."franchise_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_franchises_id_idx" ON "payload_locked_documents_rels" USING btree ("franchises_id");
  CREATE INDEX "payload_locked_documents_rels_franchise_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("franchise_pages_id");
  -- the five franchises there were, so users keep theirs; npm run import:all -- franchises fills in the rest
  INSERT INTO "franchises" ("id", "name", "kind", "_status") VALUES
    ('reno', 'Reno', 'own', 'published'), ('sacramento', 'Sacramento', 'office', 'published'), ('bay-area', 'Bay Area', 'office', 'published'),
    ('walnut-creek', 'Walnut Creek', 'office', 'published'), ('san-jose', 'San Jose', 'office', 'published')
    ON CONFLICT ("id") DO NOTHING;
  INSERT INTO "users_rels" ("order", "parent_id", "path", "franchises_id")
    SELECT "order", "parent_id", 'sites', "value" FROM "_cms6_users_sites" WHERE "value" IN (SELECT "id" FROM "franchises");
  DROP TABLE "_cms6_users_sites";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "franchises_area_served" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchises" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchises_v_version_area_served" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchises_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_lines_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_regions_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages_city_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "franchise_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_lines_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_regions_cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v_version_city_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_franchise_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "users_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "franchises_area_served" CASCADE;
  DROP TABLE "franchises" CASCADE;
  DROP TABLE "_franchises_v_version_area_served" CASCADE;
  DROP TABLE "_franchises_v" CASCADE;
  DROP TABLE "franchise_pages_lines_list" CASCADE;
  DROP TABLE "franchise_pages_lines" CASCADE;
  DROP TABLE "franchise_pages_faq" CASCADE;
  DROP TABLE "franchise_pages_cities" CASCADE;
  DROP TABLE "franchise_pages_regions_cities" CASCADE;
  DROP TABLE "franchise_pages_regions" CASCADE;
  DROP TABLE "franchise_pages_city_cards" CASCADE;
  DROP TABLE "franchise_pages" CASCADE;
  DROP TABLE "_franchise_pages_v_version_lines_list" CASCADE;
  DROP TABLE "_franchise_pages_v_version_lines" CASCADE;
  DROP TABLE "_franchise_pages_v_version_faq" CASCADE;
  DROP TABLE "_franchise_pages_v_version_cities" CASCADE;
  DROP TABLE "_franchise_pages_v_version_regions_cities" CASCADE;
  DROP TABLE "_franchise_pages_v_version_regions" CASCADE;
  DROP TABLE "_franchise_pages_v_version_city_cards" CASCADE;
  DROP TABLE "_franchise_pages_v" CASCADE;
  DROP TABLE "users_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_franchises_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_franchise_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_franchises_id_idx";
  DROP INDEX "payload_locked_documents_rels_franchise_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "franchises_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "franchise_pages_id";
  DROP TYPE "public"."enum_franchises_kind";
  DROP TYPE "public"."enum_franchises_status";
  DROP TYPE "public"."enum__franchises_v_version_kind";
  DROP TYPE "public"."enum__franchises_v_version_status";
  DROP TYPE "public"."enum_franchise_pages_status";
  DROP TYPE "public"."enum__franchise_pages_v_version_status";`)
}

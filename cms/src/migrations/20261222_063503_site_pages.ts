import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_pages_kind" AS ENUM('Main pages', 'Services', 'Lists', 'Ad pages', 'Thank-you pages', 'Legal');
  CREATE TYPE "public"."enum_site_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_pages_v_version_kind" AS ENUM('Main pages', 'Services', 'Lists', 'Ad pages', 'Thank-you pages', 'Legal');
  CREATE TYPE "public"."enum__site_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "site_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"values" jsonb,
  	"franchise" varchar,
  	"name" varchar,
  	"path" varchar,
  	"kind" "enum_site_pages_kind",
  	"follows" varchar,
  	"file" varchar,
  	"follow_files" jsonb,
  	"followers" jsonb,
  	"outline" jsonb,
  	"file_sha" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_site_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_site_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_values" jsonb,
  	"version_franchise" varchar,
  	"version_name" varchar,
  	"version_path" varchar,
  	"version_kind" "enum__site_pages_v_version_kind",
  	"version_follows" varchar,
  	"version_file" varchar,
  	"version_follow_files" jsonb,
  	"version_followers" jsonb,
  	"version_outline" jsonb,
  	"version_file_sha" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__site_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "franchise_pages" ADD COLUMN "texts_elsewhere" boolean DEFAULT false;
  ALTER TABLE "_franchise_pages_v" ADD COLUMN "version_texts_elsewhere" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "site_pages_id" integer;
  ALTER TABLE "_site_pages_v" ADD CONSTRAINT "_site_pages_v_parent_id_site_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_pages"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_pages_franchise_idx" ON "site_pages" USING btree ("franchise");
  CREATE UNIQUE INDEX "site_pages_path_idx" ON "site_pages" USING btree ("path");
  CREATE INDEX "site_pages_updated_at_idx" ON "site_pages" USING btree ("updated_at");
  CREATE INDEX "site_pages_created_at_idx" ON "site_pages" USING btree ("created_at");
  CREATE INDEX "site_pages__status_idx" ON "site_pages" USING btree ("_status");
  CREATE INDEX "_site_pages_v_parent_idx" ON "_site_pages_v" USING btree ("parent_id");
  CREATE INDEX "_site_pages_v_version_version_franchise_idx" ON "_site_pages_v" USING btree ("version_franchise");
  CREATE INDEX "_site_pages_v_version_version_path_idx" ON "_site_pages_v" USING btree ("version_path");
  CREATE INDEX "_site_pages_v_version_version_updated_at_idx" ON "_site_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_site_pages_v_version_version_created_at_idx" ON "_site_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_site_pages_v_version_version__status_idx" ON "_site_pages_v" USING btree ("version__status");
  CREATE INDEX "_site_pages_v_created_at_idx" ON "_site_pages_v" USING btree ("created_at");
  CREATE INDEX "_site_pages_v_updated_at_idx" ON "_site_pages_v" USING btree ("updated_at");
  CREATE INDEX "_site_pages_v_latest_idx" ON "_site_pages_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_site_pages_fk" FOREIGN KEY ("site_pages_id") REFERENCES "public"."site_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_site_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("site_pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_pages_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_pages" CASCADE;
  DROP TABLE "_site_pages_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_site_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_site_pages_id_idx";
  ALTER TABLE "franchise_pages" DROP COLUMN "texts_elsewhere";
  ALTER TABLE "_franchise_pages_v" DROP COLUMN "version_texts_elsewhere";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "site_pages_id";
  DROP TYPE "public"."enum_site_pages_kind";
  DROP TYPE "public"."enum_site_pages_status";
  DROP TYPE "public"."enum__site_pages_v_version_kind";
  DROP TYPE "public"."enum__site_pages_v_version_status";`)
}

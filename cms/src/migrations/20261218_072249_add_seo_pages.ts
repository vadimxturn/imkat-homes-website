import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_seo_pages_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum_seo_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__seo_pages_v_version_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum__seo_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "seo_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"site" "enum_seo_pages_site",
  	"path" varchar,
  	"page_id" varchar,
  	"file_sha" varchar,
  	"title" varchar,
  	"description" varchar,
  	"og_media_id" integer,
  	"og_image" varchar,
  	"robots" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_seo_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_seo_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" varchar,
  	"version_site" "enum__seo_pages_v_version_site",
  	"version_path" varchar,
  	"version_page_id" varchar,
  	"version_file_sha" varchar,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_og_media_id" integer,
  	"version_og_image" varchar,
  	"version_robots" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__seo_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "seo_pages_id" integer;
  ALTER TABLE "seo_pages" ADD CONSTRAINT "seo_pages_og_media_id_media_id_fk" FOREIGN KEY ("og_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_seo_pages_v" ADD CONSTRAINT "_seo_pages_v_parent_id_seo_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."seo_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_seo_pages_v" ADD CONSTRAINT "_seo_pages_v_version_og_media_id_media_id_fk" FOREIGN KEY ("version_og_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "seo_pages_key_idx" ON "seo_pages" USING btree ("key");
  CREATE INDEX "seo_pages_og_media_idx" ON "seo_pages" USING btree ("og_media_id");
  CREATE INDEX "seo_pages_updated_at_idx" ON "seo_pages" USING btree ("updated_at");
  CREATE INDEX "seo_pages_created_at_idx" ON "seo_pages" USING btree ("created_at");
  CREATE INDEX "seo_pages__status_idx" ON "seo_pages" USING btree ("_status");
  CREATE INDEX "_seo_pages_v_parent_idx" ON "_seo_pages_v" USING btree ("parent_id");
  CREATE INDEX "_seo_pages_v_version_version_key_idx" ON "_seo_pages_v" USING btree ("version_key");
  CREATE INDEX "_seo_pages_v_version_version_og_media_idx" ON "_seo_pages_v" USING btree ("version_og_media_id");
  CREATE INDEX "_seo_pages_v_version_version_updated_at_idx" ON "_seo_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_seo_pages_v_version_version_created_at_idx" ON "_seo_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_seo_pages_v_version_version__status_idx" ON "_seo_pages_v" USING btree ("version__status");
  CREATE INDEX "_seo_pages_v_created_at_idx" ON "_seo_pages_v" USING btree ("created_at");
  CREATE INDEX "_seo_pages_v_updated_at_idx" ON "_seo_pages_v" USING btree ("updated_at");
  CREATE INDEX "_seo_pages_v_latest_idx" ON "_seo_pages_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_pages_fk" FOREIGN KEY ("seo_pages_id") REFERENCES "public"."seo_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_seo_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "seo_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_seo_pages_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "seo_pages" CASCADE;
  DROP TABLE "_seo_pages_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_seo_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_seo_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "seo_pages_id";
  DROP TYPE "public"."enum_seo_pages_site";
  DROP TYPE "public"."enum_seo_pages_status";
  DROP TYPE "public"."enum__seo_pages_v_version_site";
  DROP TYPE "public"."enum__seo_pages_v_version_status";`)
}

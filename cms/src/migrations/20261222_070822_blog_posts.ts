// Blog posts (CMS10): one form for every post. The article is kept in parts (`body`) instead of as one HTML text with a
// separate menu. The 20 Reno guide articles there are, with their versions and unpublished drafts, are converted here
// before the old columns go; the other posts come with `npm run import:all -- posts`.
import { guideParts } from '../contentTypes/posts'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum_posts_kind" AS ENUM('wordpress', 'guide', 'new');
  CREATE TYPE "public"."enum__posts_v_version_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum__posts_v_version_kind" AS ENUM('wordpress', 'guide', 'new');
  ALTER TABLE "posts" DROP CONSTRAINT "posts_media_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_media_id_media_id_fk";
  
  DROP INDEX "posts_media_idx";
  DROP INDEX "_posts_v_version_version_media_idx";
  DROP INDEX "posts_slug_idx";
  ALTER TABLE "posts" ALTER COLUMN "approved" SET DEFAULT true;
  ALTER TABLE "_posts_v" ALTER COLUMN "version_approved" SET DEFAULT true;
  ALTER TABLE "posts" ADD COLUMN "body" jsonb;
  ALTER TABLE "posts" ADD COLUMN "site" "enum_posts_site";
  ALTER TABLE "posts" ADD COLUMN "hidden" boolean;
  ALTER TABLE "posts" ADD COLUMN "kind" "enum_posts_kind";
  ALTER TABLE "posts" ADD COLUMN "photo_width" numeric;
  ALTER TABLE "posts" ADD COLUMN "photo_height" numeric;
  ALTER TABLE "_posts_v" ADD COLUMN "version_body" jsonb;
  ALTER TABLE "_posts_v" ADD COLUMN "version_site" "enum__posts_v_version_site";
  ALTER TABLE "_posts_v" ADD COLUMN "version_hidden" boolean;
  ALTER TABLE "_posts_v" ADD COLUMN "version_kind" "enum__posts_v_version_kind";
  ALTER TABLE "_posts_v" ADD COLUMN "version_photo_width" numeric;
  ALTER TABLE "_posts_v" ADD COLUMN "version_photo_height" numeric;
  CREATE UNIQUE INDEX "posts_path_idx" ON "posts" USING btree ("path");
  CREATE INDEX "posts_iso_date_idx" ON "posts" USING btree ("iso_date");
  CREATE INDEX "_posts_v_version_version_path_idx" ON "_posts_v" USING btree ("version_path");
  CREATE INDEX "_posts_v_version_version_iso_date_idx" ON "_posts_v" USING btree ("version_iso_date");
  CREATE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
`)

  // t: the table, its columns' prefix, its menu table
  for (const [t, v, menu] of [['posts', '', 'posts_sections'], ['_posts_v', 'version_', '_posts_v_version_sections']] as const) {
    const col = (name: string) => sql.identifier(`${v}${name}`)
    const table = sql.identifier(t)
    // an uploaded photo took the place of the address on publish
    await db.execute(sql`UPDATE ${table} SET ${col('photo')} = m.url FROM media m WHERE ${table}.${col('media_id')} = m.id AND m.url LIKE 'https://%'`)
    const { rows } = await db.execute(sql`SELECT id, ${col('path')} AS path, ${col('article_html')} AS html FROM ${table}`)
    for (const row of rows as { id: number; path: string | null; html: string | null }[]) {
      const { rows: names } = await db.execute(sql`SELECT section_id AS id, title FROM ${sql.identifier(menu)} WHERE _parent_id = ${row.id} ORDER BY _order`)
      let body: string | null = null
      try {
        body = JSON.stringify(guideParts(row.html ?? '', names as { id: string; title: string }[]))
      } catch (e) {
        // an article text broken by hand: loaded again from the website by the import
        payload.logger.warn(`${t} ${row.id} (${row.path}): article text not converted, ${(e as Error).message}`)
      }
      await db.execute(sql`UPDATE ${table} SET ${col('body')} = ${body}::jsonb, ${col('kind')} = 'guide', ${col('site')} = 'reno' WHERE id = ${row.id}`)
    }
  }

  await db.execute(sql`
  ALTER TABLE "posts_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_sections" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_sections" CASCADE;
  DROP TABLE "_posts_v_version_sections" CASCADE;
  ALTER TABLE "posts" DROP COLUMN "html_sha";
  ALTER TABLE "posts" DROP COLUMN "html_source";
  ALTER TABLE "posts" DROP COLUMN "media_id";
  ALTER TABLE "posts" DROP COLUMN "article_html";
  ALTER TABLE "_posts_v" DROP COLUMN "version_html_sha";
  ALTER TABLE "_posts_v" DROP COLUMN "version_html_source";
  ALTER TABLE "_posts_v" DROP COLUMN "version_media_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_article_html";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "posts_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"title" varchar
  );
  
  CREATE TABLE "_posts_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  DROP INDEX "posts_path_idx";
  DROP INDEX "posts_iso_date_idx";
  DROP INDEX "_posts_v_version_version_path_idx";
  DROP INDEX "_posts_v_version_version_iso_date_idx";
  DROP INDEX "posts_slug_idx";
  ALTER TABLE "posts" ALTER COLUMN "approved" DROP DEFAULT;
  ALTER TABLE "_posts_v" ALTER COLUMN "version_approved" DROP DEFAULT;
  ALTER TABLE "posts" ADD COLUMN "html_sha" varchar;
  ALTER TABLE "posts" ADD COLUMN "html_source" varchar;
  ALTER TABLE "posts" ADD COLUMN "media_id" integer;
  ALTER TABLE "posts" ADD COLUMN "article_html" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_html_sha" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_html_source" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_media_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_article_html" varchar;
  ALTER TABLE "posts_sections" ADD CONSTRAINT "posts_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_sections" ADD CONSTRAINT "_posts_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_sections_order_idx" ON "posts_sections" USING btree ("_order");
  CREATE INDEX "posts_sections_parent_id_idx" ON "posts_sections" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_sections_order_idx" ON "_posts_v_version_sections" USING btree ("_order");
  CREATE INDEX "_posts_v_version_sections_parent_id_idx" ON "_posts_v_version_sections" USING btree ("_parent_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_media_id_media_id_fk" FOREIGN KEY ("version_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_media_idx" ON "posts" USING btree ("media_id");
  CREATE INDEX "_posts_v_version_version_media_idx" ON "_posts_v" USING btree ("version_media_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  ALTER TABLE "posts" DROP COLUMN "body";
  ALTER TABLE "posts" DROP COLUMN "site";
  ALTER TABLE "posts" DROP COLUMN "hidden";
  ALTER TABLE "posts" DROP COLUMN "kind";
  ALTER TABLE "posts" DROP COLUMN "photo_width";
  ALTER TABLE "posts" DROP COLUMN "photo_height";
  ALTER TABLE "_posts_v" DROP COLUMN "version_body";
  ALTER TABLE "_posts_v" DROP COLUMN "version_site";
  ALTER TABLE "_posts_v" DROP COLUMN "version_hidden";
  ALTER TABLE "_posts_v" DROP COLUMN "version_kind";
  ALTER TABLE "_posts_v" DROP COLUMN "version_photo_width";
  ALTER TABLE "_posts_v" DROP COLUMN "version_photo_height";
  DROP TYPE "public"."enum_posts_site";
  DROP TYPE "public"."enum_posts_kind";
  DROP TYPE "public"."enum__posts_v_version_site";
  DROP TYPE "public"."enum__posts_v_version_kind";`)
}

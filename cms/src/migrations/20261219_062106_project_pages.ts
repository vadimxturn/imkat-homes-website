import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_featured_photos" ADD COLUMN "media_id" integer;
  ALTER TABLE "projects_gallery" ADD COLUMN "media_id" integer;
  ALTER TABLE "projects" ADD COLUMN "highlight_title" varchar;
  ALTER TABLE "_projects_v_version_featured_photos" ADD COLUMN "media_id" integer;
  ALTER TABLE "_projects_v_version_gallery" ADD COLUMN "media_id" integer;
  ALTER TABLE "_projects_v" ADD COLUMN "version_highlight_title" varchar;
  ALTER TABLE "media" ADD COLUMN "prefix" varchar DEFAULT '';
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "projects_featured_photos" ADD CONSTRAINT "projects_featured_photos_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_featured_photos" ADD CONSTRAINT "_projects_v_version_featured_photos_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "projects_featured_photos_media_idx" ON "projects_featured_photos" USING btree ("media_id");
  CREATE INDEX "projects_gallery_media_idx" ON "projects_gallery" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_featured_photos_media_idx" ON "_projects_v_version_featured_photos" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_gallery_media_idx" ON "_projects_v_version_gallery" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_featured_photos" DROP CONSTRAINT "projects_featured_photos_media_id_media_id_fk";
  
  ALTER TABLE "projects_gallery" DROP CONSTRAINT "projects_gallery_media_id_media_id_fk";
  
  ALTER TABLE "_projects_v_version_featured_photos" DROP CONSTRAINT "_projects_v_version_featured_photos_media_id_media_id_fk";
  
  ALTER TABLE "_projects_v_version_gallery" DROP CONSTRAINT "_projects_v_version_gallery_media_id_media_id_fk";
  
  DROP INDEX "projects_featured_photos_media_idx";
  DROP INDEX "projects_gallery_media_idx";
  DROP INDEX "_projects_v_version_featured_photos_media_idx";
  DROP INDEX "_projects_v_version_gallery_media_idx";
  ALTER TABLE "projects_featured_photos" DROP COLUMN "media_id";
  ALTER TABLE "projects_gallery" DROP COLUMN "media_id";
  ALTER TABLE "projects" DROP COLUMN "highlight_title";
  ALTER TABLE "_projects_v_version_featured_photos" DROP COLUMN "media_id";
  ALTER TABLE "_projects_v_version_gallery" DROP COLUMN "media_id";
  ALTER TABLE "_projects_v" DROP COLUMN "version_highlight_title";
  ALTER TABLE "media" DROP COLUMN "prefix";
  ALTER TABLE "media" DROP COLUMN "_objectkey";`)
}

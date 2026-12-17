import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "city" ADD COLUMN "content_l7699_hero_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_stats_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_stats_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_stats_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_stats_photo4_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_reasons_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_reasons_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_types_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_process_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_process_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_process_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_process_photo4_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_compare_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_compare_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l7699_dream_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_hero_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_trusted_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_trusted_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_trusted_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_trusted_photo4_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_regulations_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_process_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo4_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo5_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo6_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29170_reasons_photo7_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_hero_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_why_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_why_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_why_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_why_photo4_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_one_team_photo1_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_one_team_photo2_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_one_team_photo3_media_id" integer;
  ALTER TABLE "city" ADD COLUMN "content_l29183_one_team_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_hero_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_stats_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_stats_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_stats_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_stats_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_reasons_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_reasons_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_types_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_process_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_process_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_process_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_process_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_compare_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_compare_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l7699_dream_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_hero_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_trusted_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_trusted_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_trusted_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_trusted_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_regulations_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_process_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo5_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo6_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29170_reasons_photo7_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_hero_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_why_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_why_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_why_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_why_photo4_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_one_team_photo1_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_one_team_photo2_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_one_team_photo3_media_id" integer;
  ALTER TABLE "_city_v" ADD COLUMN "version_content_l29183_one_team_photo4_media_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_stats_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_stats_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_stats_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l7699_stats_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_stats_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l7699_stats_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_stats_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l7699_stats_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_reasons_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_reasons_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l7699_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_types_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_types_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_process_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_process_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l7699_process_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_process_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l7699_process_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_process_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l7699_process_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_compare_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_compare_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_compare_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l7699_compare_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l7699_dream_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l7699_dream_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29170_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_trusted_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29170_trusted_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_trusted_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l29170_trusted_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_trusted_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l29170_trusted_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_trusted_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l29170_trusted_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_regulations_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29170_regulations_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_process_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29170_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo5_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo5_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo6_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo6_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29170_reasons_photo7_media_id_media_id_fk" FOREIGN KEY ("content_l29170_reasons_photo7_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29183_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_why_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29183_why_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_why_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l29183_why_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_why_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l29183_why_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_why_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l29183_why_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_one_team_photo1_media_id_media_id_fk" FOREIGN KEY ("content_l29183_one_team_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_one_team_photo2_media_id_media_id_fk" FOREIGN KEY ("content_l29183_one_team_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_one_team_photo3_media_id_media_id_fk" FOREIGN KEY ("content_l29183_one_team_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city" ADD CONSTRAINT "city_content_l29183_one_team_photo4_media_id_media_id_fk" FOREIGN KEY ("content_l29183_one_team_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_stats_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_stats_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_stats_photo2_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_stats_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_stats_photo3_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_stats_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_stats_photo4_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_stats_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_types_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_types_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_dream_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l7699_dream_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l29170_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l29183_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_why_photo1_media_id_media_id_fk" FOREIGN KEY ("version_content_l29183_why_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_why_photo2_media_id_media_id_fk" FOREIGN KEY ("version_content_l29183_why_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_why_photo3_media_id_media_id_fk" FOREIGN KEY ("version_content_l29183_why_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_why_photo4_media_id_media_id_fk" FOREIGN KEY ("version_content_l29183_why_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_reasons_photo1_media__f1028a85_fk" FOREIGN KEY ("version_content_l7699_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_reasons_photo2_media__f9a2f4de_fk" FOREIGN KEY ("version_content_l7699_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_process_photo1_media__572d45fd_fk" FOREIGN KEY ("version_content_l7699_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_process_photo2_media__82f2cdb6_fk" FOREIGN KEY ("version_content_l7699_process_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_process_photo3_media__4d8a3683_fk" FOREIGN KEY ("version_content_l7699_process_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_process_photo4_media__f3342f4c_fk" FOREIGN KEY ("version_content_l7699_process_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_compare_photo1_media__a488f88f_fk" FOREIGN KEY ("version_content_l7699_compare_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l7699_compare_photo2_media__31162d14_fk" FOREIGN KEY ("version_content_l7699_compare_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_trusted_photo1_media_43aa303b_fk" FOREIGN KEY ("version_content_l29170_trusted_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_trusted_photo2_media_956d1220_fk" FOREIGN KEY ("version_content_l29170_trusted_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_trusted_photo3_media_ade1fff5_fk" FOREIGN KEY ("version_content_l29170_trusted_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_trusted_photo4_media_d55e2ca2_fk" FOREIGN KEY ("version_content_l29170_trusted_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_regulations_photo1_m_a136ca25_fk" FOREIGN KEY ("version_content_l29170_regulations_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_process_photo1_media_a2636739_fk" FOREIGN KEY ("version_content_l29170_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo1_media_5069d3f9_fk" FOREIGN KEY ("version_content_l29170_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo2_media_b6e25f52_fk" FOREIGN KEY ("version_content_l29170_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo3_media_73281aef_fk" FOREIGN KEY ("version_content_l29170_reasons_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo4_media_87c0c250_fk" FOREIGN KEY ("version_content_l29170_reasons_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo5_media_b314f5e5_fk" FOREIGN KEY ("version_content_l29170_reasons_photo5_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo6_media_218156be_fk" FOREIGN KEY ("version_content_l29170_reasons_photo6_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29170_reasons_photo7_media_e229c82b_fk" FOREIGN KEY ("version_content_l29170_reasons_photo7_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_one_team_photo1_medi_ccafc96a_fk" FOREIGN KEY ("version_content_l29183_one_team_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_one_team_photo2_medi_9ee4b1f1_fk" FOREIGN KEY ("version_content_l29183_one_team_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_one_team_photo3_medi_ed9373cc_fk" FOREIGN KEY ("version_content_l29183_one_team_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_version_content_l29183_one_team_photo4_medi_47e97b03_fk" FOREIGN KEY ("version_content_l29183_one_team_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "city_content_l7699_hero_photo1_content_l7699_hero_photo1_idx" ON "city" USING btree ("content_l7699_hero_photo1_media_id");
  CREATE INDEX "city_content_l7699_stats_photo1_content_l7699_stats_phot_idx" ON "city" USING btree ("content_l7699_stats_photo1_media_id");
  CREATE INDEX "city_content_l7699_stats_photo2_content_l7699_stats_phot_idx" ON "city" USING btree ("content_l7699_stats_photo2_media_id");
  CREATE INDEX "city_content_l7699_stats_photo3_content_l7699_stats_phot_idx" ON "city" USING btree ("content_l7699_stats_photo3_media_id");
  CREATE INDEX "city_content_l7699_stats_photo4_content_l7699_stats_phot_idx" ON "city" USING btree ("content_l7699_stats_photo4_media_id");
  CREATE INDEX "city_content_l7699_reasons_photo1_content_l7699_reasons__idx" ON "city" USING btree ("content_l7699_reasons_photo1_media_id");
  CREATE INDEX "city_content_l7699_reasons_photo2_content_l7699_reasons__idx" ON "city" USING btree ("content_l7699_reasons_photo2_media_id");
  CREATE INDEX "city_content_l7699_types_photo1_content_l7699_types_phot_idx" ON "city" USING btree ("content_l7699_types_photo1_media_id");
  CREATE INDEX "city_content_l7699_process_photo1_content_l7699_process__idx" ON "city" USING btree ("content_l7699_process_photo1_media_id");
  CREATE INDEX "city_content_l7699_process_photo2_content_l7699_process__idx" ON "city" USING btree ("content_l7699_process_photo2_media_id");
  CREATE INDEX "city_content_l7699_process_photo3_content_l7699_process__idx" ON "city" USING btree ("content_l7699_process_photo3_media_id");
  CREATE INDEX "city_content_l7699_process_photo4_content_l7699_process__idx" ON "city" USING btree ("content_l7699_process_photo4_media_id");
  CREATE INDEX "city_content_l7699_compare_photo1_content_l7699_compare__idx" ON "city" USING btree ("content_l7699_compare_photo1_media_id");
  CREATE INDEX "city_content_l7699_compare_photo2_content_l7699_compare__idx" ON "city" USING btree ("content_l7699_compare_photo2_media_id");
  CREATE INDEX "city_content_l7699_dream_photo1_content_l7699_dream_phot_idx" ON "city" USING btree ("content_l7699_dream_photo1_media_id");
  CREATE INDEX "city_content_l29170_hero_photo1_content_l29170_hero_phot_idx" ON "city" USING btree ("content_l29170_hero_photo1_media_id");
  CREATE INDEX "city_content_l29170_trusted_photo1_content_l29170_truste_idx" ON "city" USING btree ("content_l29170_trusted_photo1_media_id");
  CREATE INDEX "city_content_l29170_trusted_photo2_content_l29170_truste_idx" ON "city" USING btree ("content_l29170_trusted_photo2_media_id");
  CREATE INDEX "city_content_l29170_trusted_photo3_content_l29170_truste_idx" ON "city" USING btree ("content_l29170_trusted_photo3_media_id");
  CREATE INDEX "city_content_l29170_trusted_photo4_content_l29170_truste_idx" ON "city" USING btree ("content_l29170_trusted_photo4_media_id");
  CREATE INDEX "city_content_l29170_regulations_photo1_content_l29170_re_idx" ON "city" USING btree ("content_l29170_regulations_photo1_media_id");
  CREATE INDEX "city_content_l29170_process_photo1_content_l29170_proces_idx" ON "city" USING btree ("content_l29170_process_photo1_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo1_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo1_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo2_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo2_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo3_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo3_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo4_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo4_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo5_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo5_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo6_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo6_media_id");
  CREATE INDEX "city_content_l29170_reasons_photo7_content_l29170_reason_idx" ON "city" USING btree ("content_l29170_reasons_photo7_media_id");
  CREATE INDEX "city_content_l29183_hero_photo1_content_l29183_hero_phot_idx" ON "city" USING btree ("content_l29183_hero_photo1_media_id");
  CREATE INDEX "city_content_l29183_why_photo1_content_l29183_why_photo1_idx" ON "city" USING btree ("content_l29183_why_photo1_media_id");
  CREATE INDEX "city_content_l29183_why_photo2_content_l29183_why_photo2_idx" ON "city" USING btree ("content_l29183_why_photo2_media_id");
  CREATE INDEX "city_content_l29183_why_photo3_content_l29183_why_photo3_idx" ON "city" USING btree ("content_l29183_why_photo3_media_id");
  CREATE INDEX "city_content_l29183_why_photo4_content_l29183_why_photo4_idx" ON "city" USING btree ("content_l29183_why_photo4_media_id");
  CREATE INDEX "city_content_l29183_one_team_photo1_content_l29183_one_t_idx" ON "city" USING btree ("content_l29183_one_team_photo1_media_id");
  CREATE INDEX "city_content_l29183_one_team_photo2_content_l29183_one_t_idx" ON "city" USING btree ("content_l29183_one_team_photo2_media_id");
  CREATE INDEX "city_content_l29183_one_team_photo3_content_l29183_one_t_idx" ON "city" USING btree ("content_l29183_one_team_photo3_media_id");
  CREATE INDEX "city_content_l29183_one_team_photo4_content_l29183_one_t_idx" ON "city" USING btree ("content_l29183_one_team_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l7699_hero_photo1_version_conten_idx" ON "_city_v" USING btree ("version_content_l7699_hero_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_stats_photo1_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_stats_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_stats_photo2_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_stats_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l7699_stats_photo3_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_stats_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l7699_stats_photo4_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_stats_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l7699_reasons_photo1_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_reasons_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_reasons_photo2_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_reasons_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l7699_types_photo1_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_types_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_process_photo1_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_process_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_process_photo2_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_process_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l7699_process_photo3_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_process_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l7699_process_photo4_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_process_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_photo1_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_compare_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_photo2_version_con_idx" ON "_city_v" USING btree ("version_content_l7699_compare_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l7699_dream_photo1_version_conte_idx" ON "_city_v" USING btree ("version_content_l7699_dream_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_hero_photo1_version_conte_idx" ON "_city_v" USING btree ("version_content_l29170_hero_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_trusted_photo1_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_trusted_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_trusted_photo2_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_trusted_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l29170_trusted_photo3_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_trusted_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l29170_trusted_photo4_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_trusted_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l29170_regulations_photo1_versio_idx" ON "_city_v" USING btree ("version_content_l29170_regulations_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_process_photo1_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_process_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo1_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo2_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo3_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo4_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo5_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo5_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo6_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo6_media_id");
  CREATE INDEX "_city_v_version_content_l29170_reasons_photo7_version_co_idx" ON "_city_v" USING btree ("version_content_l29170_reasons_photo7_media_id");
  CREATE INDEX "_city_v_version_content_l29183_hero_photo1_version_conte_idx" ON "_city_v" USING btree ("version_content_l29183_hero_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29183_why_photo1_version_conten_idx" ON "_city_v" USING btree ("version_content_l29183_why_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29183_why_photo2_version_conten_idx" ON "_city_v" USING btree ("version_content_l29183_why_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l29183_why_photo3_version_conten_idx" ON "_city_v" USING btree ("version_content_l29183_why_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l29183_why_photo4_version_conten_idx" ON "_city_v" USING btree ("version_content_l29183_why_photo4_media_id");
  CREATE INDEX "_city_v_version_content_l29183_one_team_photo1_version_c_idx" ON "_city_v" USING btree ("version_content_l29183_one_team_photo1_media_id");
  CREATE INDEX "_city_v_version_content_l29183_one_team_photo2_version_c_idx" ON "_city_v" USING btree ("version_content_l29183_one_team_photo2_media_id");
  CREATE INDEX "_city_v_version_content_l29183_one_team_photo3_version_c_idx" ON "_city_v" USING btree ("version_content_l29183_one_team_photo3_media_id");
  CREATE INDEX "_city_v_version_content_l29183_one_team_photo4_version_c_idx" ON "_city_v" USING btree ("version_content_l29183_one_team_photo4_media_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media" CASCADE;
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_stats_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_stats_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_stats_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_stats_photo4_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_reasons_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_reasons_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_types_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_process_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_process_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_process_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_process_photo4_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_compare_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_compare_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l7699_dream_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_trusted_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_trusted_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_trusted_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_trusted_photo4_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_regulations_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_process_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo4_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo5_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo6_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29170_reasons_photo7_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_why_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_why_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_why_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_why_photo4_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_one_team_photo1_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_one_team_photo2_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_one_team_photo3_media_id_media_id_fk";
  
  ALTER TABLE "city" DROP CONSTRAINT "city_content_l29183_one_team_photo4_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_stats_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_stats_photo2_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_stats_photo3_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_stats_photo4_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_types_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_dream_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_hero_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_why_photo1_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_why_photo2_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_why_photo3_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_why_photo4_media_id_media_id_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_reasons_photo1_media__f1028a85_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_reasons_photo2_media__f9a2f4de_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_process_photo1_media__572d45fd_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_process_photo2_media__82f2cdb6_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_process_photo3_media__4d8a3683_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_process_photo4_media__f3342f4c_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_compare_photo1_media__a488f88f_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l7699_compare_photo2_media__31162d14_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_trusted_photo1_media_43aa303b_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_trusted_photo2_media_956d1220_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_trusted_photo3_media_ade1fff5_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_trusted_photo4_media_d55e2ca2_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_regulations_photo1_m_a136ca25_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_process_photo1_media_a2636739_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo1_media_5069d3f9_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo2_media_b6e25f52_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo3_media_73281aef_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo4_media_87c0c250_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo5_media_b314f5e5_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo6_media_218156be_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29170_reasons_photo7_media_e229c82b_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_one_team_photo1_medi_ccafc96a_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_one_team_photo2_medi_9ee4b1f1_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_one_team_photo3_medi_ed9373cc_fk";
  
  ALTER TABLE "_city_v" DROP CONSTRAINT "_city_v_version_content_l29183_one_team_photo4_medi_47e97b03_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  DROP INDEX "city_content_l7699_hero_photo1_content_l7699_hero_photo1_idx";
  DROP INDEX "city_content_l7699_stats_photo1_content_l7699_stats_phot_idx";
  DROP INDEX "city_content_l7699_stats_photo2_content_l7699_stats_phot_idx";
  DROP INDEX "city_content_l7699_stats_photo3_content_l7699_stats_phot_idx";
  DROP INDEX "city_content_l7699_stats_photo4_content_l7699_stats_phot_idx";
  DROP INDEX "city_content_l7699_reasons_photo1_content_l7699_reasons__idx";
  DROP INDEX "city_content_l7699_reasons_photo2_content_l7699_reasons__idx";
  DROP INDEX "city_content_l7699_types_photo1_content_l7699_types_phot_idx";
  DROP INDEX "city_content_l7699_process_photo1_content_l7699_process__idx";
  DROP INDEX "city_content_l7699_process_photo2_content_l7699_process__idx";
  DROP INDEX "city_content_l7699_process_photo3_content_l7699_process__idx";
  DROP INDEX "city_content_l7699_process_photo4_content_l7699_process__idx";
  DROP INDEX "city_content_l7699_compare_photo1_content_l7699_compare__idx";
  DROP INDEX "city_content_l7699_compare_photo2_content_l7699_compare__idx";
  DROP INDEX "city_content_l7699_dream_photo1_content_l7699_dream_phot_idx";
  DROP INDEX "city_content_l29170_hero_photo1_content_l29170_hero_phot_idx";
  DROP INDEX "city_content_l29170_trusted_photo1_content_l29170_truste_idx";
  DROP INDEX "city_content_l29170_trusted_photo2_content_l29170_truste_idx";
  DROP INDEX "city_content_l29170_trusted_photo3_content_l29170_truste_idx";
  DROP INDEX "city_content_l29170_trusted_photo4_content_l29170_truste_idx";
  DROP INDEX "city_content_l29170_regulations_photo1_content_l29170_re_idx";
  DROP INDEX "city_content_l29170_process_photo1_content_l29170_proces_idx";
  DROP INDEX "city_content_l29170_reasons_photo1_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo2_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo3_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo4_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo5_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo6_content_l29170_reason_idx";
  DROP INDEX "city_content_l29170_reasons_photo7_content_l29170_reason_idx";
  DROP INDEX "city_content_l29183_hero_photo1_content_l29183_hero_phot_idx";
  DROP INDEX "city_content_l29183_why_photo1_content_l29183_why_photo1_idx";
  DROP INDEX "city_content_l29183_why_photo2_content_l29183_why_photo2_idx";
  DROP INDEX "city_content_l29183_why_photo3_content_l29183_why_photo3_idx";
  DROP INDEX "city_content_l29183_why_photo4_content_l29183_why_photo4_idx";
  DROP INDEX "city_content_l29183_one_team_photo1_content_l29183_one_t_idx";
  DROP INDEX "city_content_l29183_one_team_photo2_content_l29183_one_t_idx";
  DROP INDEX "city_content_l29183_one_team_photo3_content_l29183_one_t_idx";
  DROP INDEX "city_content_l29183_one_team_photo4_content_l29183_one_t_idx";
  DROP INDEX "_city_v_version_content_l7699_hero_photo1_version_conten_idx";
  DROP INDEX "_city_v_version_content_l7699_stats_photo1_version_conte_idx";
  DROP INDEX "_city_v_version_content_l7699_stats_photo2_version_conte_idx";
  DROP INDEX "_city_v_version_content_l7699_stats_photo3_version_conte_idx";
  DROP INDEX "_city_v_version_content_l7699_stats_photo4_version_conte_idx";
  DROP INDEX "_city_v_version_content_l7699_reasons_photo1_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_reasons_photo2_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_types_photo1_version_conte_idx";
  DROP INDEX "_city_v_version_content_l7699_process_photo1_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_process_photo2_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_process_photo3_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_process_photo4_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_compare_photo1_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_compare_photo2_version_con_idx";
  DROP INDEX "_city_v_version_content_l7699_dream_photo1_version_conte_idx";
  DROP INDEX "_city_v_version_content_l29170_hero_photo1_version_conte_idx";
  DROP INDEX "_city_v_version_content_l29170_trusted_photo1_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_trusted_photo2_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_trusted_photo3_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_trusted_photo4_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_regulations_photo1_versio_idx";
  DROP INDEX "_city_v_version_content_l29170_process_photo1_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo1_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo2_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo3_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo4_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo5_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo6_version_co_idx";
  DROP INDEX "_city_v_version_content_l29170_reasons_photo7_version_co_idx";
  DROP INDEX "_city_v_version_content_l29183_hero_photo1_version_conte_idx";
  DROP INDEX "_city_v_version_content_l29183_why_photo1_version_conten_idx";
  DROP INDEX "_city_v_version_content_l29183_why_photo2_version_conten_idx";
  DROP INDEX "_city_v_version_content_l29183_why_photo3_version_conten_idx";
  DROP INDEX "_city_v_version_content_l29183_why_photo4_version_conten_idx";
  DROP INDEX "_city_v_version_content_l29183_one_team_photo1_version_c_idx";
  DROP INDEX "_city_v_version_content_l29183_one_team_photo2_version_c_idx";
  DROP INDEX "_city_v_version_content_l29183_one_team_photo3_version_c_idx";
  DROP INDEX "_city_v_version_content_l29183_one_team_photo4_version_c_idx";
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "city" DROP COLUMN "content_l7699_hero_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_stats_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_stats_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_stats_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_stats_photo4_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_reasons_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_reasons_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_types_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_process_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_process_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_process_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_process_photo4_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_compare_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_compare_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l7699_dream_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_hero_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_trusted_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_trusted_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_trusted_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_trusted_photo4_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_regulations_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_process_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo4_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo5_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo6_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29170_reasons_photo7_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_hero_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_why_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_why_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_why_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_why_photo4_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_one_team_photo1_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_one_team_photo2_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_one_team_photo3_media_id";
  ALTER TABLE "city" DROP COLUMN "content_l29183_one_team_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_hero_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_stats_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_stats_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_stats_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_stats_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_reasons_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_reasons_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_types_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_process_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_process_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_process_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_process_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_compare_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_compare_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l7699_dream_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_hero_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_trusted_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_trusted_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_trusted_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_trusted_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_regulations_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_process_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo5_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo6_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29170_reasons_photo7_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_hero_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_why_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_why_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_why_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_why_photo4_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_one_team_photo1_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_one_team_photo2_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_one_team_photo3_media_id";
  ALTER TABLE "_city_v" DROP COLUMN "version_content_l29183_one_team_photo4_media_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";`)
}

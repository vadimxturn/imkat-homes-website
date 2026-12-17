import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_site" AS ENUM('main', 'reno');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_models_mode" AS ENUM('keep', 'swap');
  CREATE TYPE "public"."enum_models_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__models_v_version_mode" AS ENUM('keep', 'swap');
  CREATE TYPE "public"."enum__models_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_site_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "projects_featured_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "projects_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"site" "enum_projects_site",
  	"slug" varchar,
  	"wp_path" varchar,
  	"file_sha" varchar,
  	"title" varchar,
  	"location" varchar,
  	"area" varchar,
  	"bedrooms" varchar,
  	"bathrooms" varchar,
  	"year_built" varchar,
  	"style" varchar,
  	"description_html" varchar,
  	"highlights_html" varchar,
  	"video_url" varchar,
  	"video_cover" varchar,
  	"tour3d_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_version_featured_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" varchar,
  	"version_site" "enum__projects_v_version_site",
  	"version_slug" varchar,
  	"version_wp_path" varchar,
  	"version_file_sha" varchar,
  	"version_title" varchar,
  	"version_location" varchar,
  	"version_area" varchar,
  	"version_bedrooms" varchar,
  	"version_bathrooms" varchar,
  	"version_year_built" varchar,
  	"version_style" varchar,
  	"version_description_html" varchar,
  	"version_highlights_html" varchar,
  	"version_video_url" varchar,
  	"version_video_cover" varchar,
  	"version_tour3d_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"site" "enum_events_site",
  	"slug" varchar,
  	"wp_path" varchar,
  	"file_sha" varchar,
  	"title" varchar,
  	"date" varchar,
  	"start_time" varchar,
  	"end_time" varchar,
  	"location_name" varchar,
  	"address" varchar,
  	"hero_media_id" integer,
  	"hero_image_url" varchar,
  	"hero_image_alt" varchar,
  	"intro_html" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_key" varchar,
  	"version_site" "enum__events_v_version_site",
  	"version_slug" varchar,
  	"version_wp_path" varchar,
  	"version_file_sha" varchar,
  	"version_title" varchar,
  	"version_date" varchar,
  	"version_start_time" varchar,
  	"version_end_time" varchar,
  	"version_location_name" varchar,
  	"version_address" varchar,
  	"version_hero_media_id" integer,
  	"version_hero_image_url" varchar,
  	"version_hero_image_alt" varchar,
  	"version_intro_html" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "models_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" varchar
  );
  
  CREATE TABLE "models" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"file_sha" varchar,
  	"mode" "enum_models_mode",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_models_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_models_v_version_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_models_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_file_sha" varchar,
  	"version_mode" "enum__models_v_version_mode",
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__models_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "posts_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"title" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"path" varchar,
  	"file_sha" varchar,
  	"html_sha" varchar,
  	"html_source" varchar,
  	"category" varchar,
  	"date" varchar,
  	"iso_date" varchar,
  	"approved" boolean,
  	"title" varchar,
  	"h1" varchar,
  	"description" varchar,
  	"media_id" integer,
  	"photo" varchar,
  	"photo_alt" varchar,
  	"article_html" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_posts_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_file_sha" varchar,
  	"version_html_sha" varchar,
  	"version_html_source" varchar,
  	"version_category" varchar,
  	"version_date" varchar,
  	"version_iso_date" varchar,
  	"version_approved" boolean,
  	"version_title" varchar,
  	"version_h1" varchar,
  	"version_description" varchar,
  	"version_media_id" integer,
  	"version_photo" varchar,
  	"version_photo_alt" varchar,
  	"version_article_html" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "site_settings_main_trust_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_main_trust_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "site_settings_reno_trust_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_reno_trust_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_sha" varchar,
  	"source" varchar,
  	"main_name" varchar,
  	"main_origin" varchar,
  	"main_base_path" varchar,
  	"main_state_code" varchar,
  	"main_state_name" varchar,
  	"main_phone_display" varchar,
  	"main_phone_e164" varchar,
  	"main_phone_schema" varchar,
  	"main_license_state" varchar,
  	"main_license_number" varchar,
  	"main_use_site_rating" boolean,
  	"main_quote_href" varchar,
  	"main_projects_text" varchar,
  	"reno_name" varchar,
  	"reno_origin" varchar,
  	"reno_base_path" varchar,
  	"reno_state_code" varchar,
  	"reno_state_name" varchar,
  	"reno_region" varchar,
  	"reno_phone_display" varchar,
  	"reno_phone_e164" varchar,
  	"reno_phone_schema" varchar,
  	"reno_license_state" varchar,
  	"reno_license_number" varchar,
  	"reno_use_site_rating" boolean,
  	"reno_quote_href" varchar,
  	"reno_projects_text" varchar,
  	"_status" "enum_site_settings_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_settings_v_version_main_trust_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_main_trust_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_reno_trust_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_reno_trust_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_file_sha" varchar,
  	"version_source" varchar,
  	"version_main_name" varchar,
  	"version_main_origin" varchar,
  	"version_main_base_path" varchar,
  	"version_main_state_code" varchar,
  	"version_main_state_name" varchar,
  	"version_main_phone_display" varchar,
  	"version_main_phone_e164" varchar,
  	"version_main_phone_schema" varchar,
  	"version_main_license_state" varchar,
  	"version_main_license_number" varchar,
  	"version_main_use_site_rating" boolean,
  	"version_main_quote_href" varchar,
  	"version_main_projects_text" varchar,
  	"version_reno_name" varchar,
  	"version_reno_origin" varchar,
  	"version_reno_base_path" varchar,
  	"version_reno_state_code" varchar,
  	"version_reno_state_name" varchar,
  	"version_reno_region" varchar,
  	"version_reno_phone_display" varchar,
  	"version_reno_phone_e164" varchar,
  	"version_reno_phone_schema" varchar,
  	"version_reno_license_state" varchar,
  	"version_reno_license_number" varchar,
  	"version_reno_use_site_rating" boolean,
  	"version_reno_quote_href" varchar,
  	"version_reno_projects_text" varchar,
  	"version__status" "enum__site_settings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "models_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "projects_featured_photos" ADD CONSTRAINT "projects_featured_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_featured_photos" ADD CONSTRAINT "_projects_v_version_featured_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_hero_media_id_media_id_fk" FOREIGN KEY ("hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_hero_media_id_media_id_fk" FOREIGN KEY ("version_hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "models_styles" ADD CONSTRAINT "models_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_models_v_version_styles" ADD CONSTRAINT "_models_v_version_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_models_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_models_v" ADD CONSTRAINT "_models_v_parent_id_models_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_sections" ADD CONSTRAINT "posts_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_version_sections" ADD CONSTRAINT "_posts_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_media_id_media_id_fk" FOREIGN KEY ("version_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_main_trust_checks" ADD CONSTRAINT "site_settings_main_trust_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_main_trust_stats" ADD CONSTRAINT "site_settings_main_trust_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_reno_trust_checks" ADD CONSTRAINT "site_settings_reno_trust_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_reno_trust_stats" ADD CONSTRAINT "site_settings_reno_trust_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_main_trust_checks" ADD CONSTRAINT "_site_settings_v_version_main_trust_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_main_trust_stats" ADD CONSTRAINT "_site_settings_v_version_main_trust_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_reno_trust_checks" ADD CONSTRAINT "_site_settings_v_version_reno_trust_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_reno_trust_stats" ADD CONSTRAINT "_site_settings_v_version_reno_trust_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_featured_photos_order_idx" ON "projects_featured_photos" USING btree ("_order");
  CREATE INDEX "projects_featured_photos_parent_id_idx" ON "projects_featured_photos" USING btree ("_parent_id");
  CREATE INDEX "projects_gallery_order_idx" ON "projects_gallery" USING btree ("_order");
  CREATE INDEX "projects_gallery_parent_id_idx" ON "projects_gallery" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_key_idx" ON "projects" USING btree ("key");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_featured_photos_order_idx" ON "_projects_v_version_featured_photos" USING btree ("_order");
  CREATE INDEX "_projects_v_version_featured_photos_parent_id_idx" ON "_projects_v_version_featured_photos" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_gallery_order_idx" ON "_projects_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_version_gallery_parent_id_idx" ON "_projects_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_key_idx" ON "_projects_v" USING btree ("version_key");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE UNIQUE INDEX "events_key_idx" ON "events" USING btree ("key");
  CREATE INDEX "events_hero_media_idx" ON "events" USING btree ("hero_media_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_key_idx" ON "_events_v" USING btree ("version_key");
  CREATE INDEX "_events_v_version_version_hero_media_idx" ON "_events_v" USING btree ("version_hero_media_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "models_styles_order_idx" ON "models_styles" USING btree ("_order");
  CREATE INDEX "models_styles_parent_id_idx" ON "models_styles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "models_slug_idx" ON "models" USING btree ("slug");
  CREATE INDEX "models_updated_at_idx" ON "models" USING btree ("updated_at");
  CREATE INDEX "models_created_at_idx" ON "models" USING btree ("created_at");
  CREATE INDEX "models__status_idx" ON "models" USING btree ("_status");
  CREATE INDEX "_models_v_version_styles_order_idx" ON "_models_v_version_styles" USING btree ("_order");
  CREATE INDEX "_models_v_version_styles_parent_id_idx" ON "_models_v_version_styles" USING btree ("_parent_id");
  CREATE INDEX "_models_v_parent_idx" ON "_models_v" USING btree ("parent_id");
  CREATE INDEX "_models_v_version_version_slug_idx" ON "_models_v" USING btree ("version_slug");
  CREATE INDEX "_models_v_version_version_updated_at_idx" ON "_models_v" USING btree ("version_updated_at");
  CREATE INDEX "_models_v_version_version_created_at_idx" ON "_models_v" USING btree ("version_created_at");
  CREATE INDEX "_models_v_version_version__status_idx" ON "_models_v" USING btree ("version__status");
  CREATE INDEX "_models_v_created_at_idx" ON "_models_v" USING btree ("created_at");
  CREATE INDEX "_models_v_updated_at_idx" ON "_models_v" USING btree ("updated_at");
  CREATE INDEX "_models_v_latest_idx" ON "_models_v" USING btree ("latest");
  CREATE INDEX "posts_sections_order_idx" ON "posts_sections" USING btree ("_order");
  CREATE INDEX "posts_sections_parent_id_idx" ON "posts_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_media_idx" ON "posts" USING btree ("media_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "_posts_v_version_sections_order_idx" ON "_posts_v_version_sections" USING btree ("_order");
  CREATE INDEX "_posts_v_version_sections_parent_id_idx" ON "_posts_v_version_sections" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_media_idx" ON "_posts_v" USING btree ("version_media_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "site_settings_main_trust_checks_order_idx" ON "site_settings_main_trust_checks" USING btree ("_order");
  CREATE INDEX "site_settings_main_trust_checks_parent_id_idx" ON "site_settings_main_trust_checks" USING btree ("_parent_id");
  CREATE INDEX "site_settings_main_trust_stats_order_idx" ON "site_settings_main_trust_stats" USING btree ("_order");
  CREATE INDEX "site_settings_main_trust_stats_parent_id_idx" ON "site_settings_main_trust_stats" USING btree ("_parent_id");
  CREATE INDEX "site_settings_reno_trust_checks_order_idx" ON "site_settings_reno_trust_checks" USING btree ("_order");
  CREATE INDEX "site_settings_reno_trust_checks_parent_id_idx" ON "site_settings_reno_trust_checks" USING btree ("_parent_id");
  CREATE INDEX "site_settings_reno_trust_stats_order_idx" ON "site_settings_reno_trust_stats" USING btree ("_order");
  CREATE INDEX "site_settings_reno_trust_stats_parent_id_idx" ON "site_settings_reno_trust_stats" USING btree ("_parent_id");
  CREATE INDEX "site_settings__status_idx" ON "site_settings" USING btree ("_status");
  CREATE INDEX "_site_settings_v_version_main_trust_checks_order_idx" ON "_site_settings_v_version_main_trust_checks" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_main_trust_checks_parent_id_idx" ON "_site_settings_v_version_main_trust_checks" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_main_trust_stats_order_idx" ON "_site_settings_v_version_main_trust_stats" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_main_trust_stats_parent_id_idx" ON "_site_settings_v_version_main_trust_stats" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_reno_trust_checks_order_idx" ON "_site_settings_v_version_reno_trust_checks" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_reno_trust_checks_parent_id_idx" ON "_site_settings_v_version_reno_trust_checks" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_reno_trust_stats_order_idx" ON "_site_settings_v_version_reno_trust_stats" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_reno_trust_stats_parent_id_idx" ON "_site_settings_v_version_reno_trust_stats" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_version__status_idx" ON "_site_settings_v" USING btree ("version__status");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "_site_settings_v_latest_idx" ON "_site_settings_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_models_fk" FOREIGN KEY ("models_id") REFERENCES "public"."models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_models_id_idx" ON "payload_locked_documents_rels" USING btree ("models_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_featured_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_featured_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "models_styles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "models" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_models_v_version_styles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_models_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_main_trust_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_main_trust_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_reno_trust_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_reno_trust_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_main_trust_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_main_trust_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_reno_trust_checks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_reno_trust_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_featured_photos" CASCADE;
  DROP TABLE "projects_gallery" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_featured_photos" CASCADE;
  DROP TABLE "_projects_v_version_gallery" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "models_styles" CASCADE;
  DROP TABLE "models" CASCADE;
  DROP TABLE "_models_v_version_styles" CASCADE;
  DROP TABLE "_models_v" CASCADE;
  DROP TABLE "posts_sections" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "_posts_v_version_sections" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "site_settings_main_trust_checks" CASCADE;
  DROP TABLE "site_settings_main_trust_stats" CASCADE;
  DROP TABLE "site_settings_reno_trust_checks" CASCADE;
  DROP TABLE "site_settings_reno_trust_stats" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "_site_settings_v_version_main_trust_checks" CASCADE;
  DROP TABLE "_site_settings_v_version_main_trust_stats" CASCADE;
  DROP TABLE "_site_settings_v_version_reno_trust_checks" CASCADE;
  DROP TABLE "_site_settings_v_version_reno_trust_stats" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_models_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_posts_fk";
  
  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_models_id_idx";
  DROP INDEX "payload_locked_documents_rels_posts_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "models_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "posts_id";
  DROP TYPE "public"."enum_projects_site";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_site";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_events_site";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_site";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_models_mode";
  DROP TYPE "public"."enum_models_status";
  DROP TYPE "public"."enum__models_v_version_mode";
  DROP TYPE "public"."enum__models_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_site_settings_status";
  DROP TYPE "public"."enum__site_settings_v_version_status";`)
}

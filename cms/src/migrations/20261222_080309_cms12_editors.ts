// The editors of CMS12: city ad pages, model plans, interior packages, shared questions, Google reviews. Their entries
// come with `npm run import:all -- landing-pages model-pages package-pages faq-sets google-reviews`. The tables of the old
// Models screen (three style rules, now part of the plans' values) stay in the database, unused.
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_landing_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__landing_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_model_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__model_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_package_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__package_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_faq_sets_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faq_sets_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_google_reviews_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__google_reviews_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "landing_pages_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "landing_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"path" varchar,
  	"city" varchar,
  	"title" varchar,
  	"description" varchar,
  	"map_url_media_id" integer,
  	"map_url" varchar,
  	"map_alt" varchar,
  	"team" varchar,
  	"family" varchar,
  	"local_team" varchar,
  	"projects_text" varchar,
  	"areas_title" varchar,
  	"areas_text" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_landing_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_landing_pages_v_version_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_landing_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_path" varchar,
  	"version_city" varchar,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_map_url_media_id" integer,
  	"version_map_url" varchar,
  	"version_map_alt" varchar,
  	"version_team" varchar,
  	"version_family" varchar,
  	"version_local_team" varchar,
  	"version_projects_text" varchar,
  	"version_areas_title" varchar,
  	"version_areas_text" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__landing_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "model_pages_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url_media_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "model_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"path" varchar,
  	"name" varchar,
  	"area" varchar,
  	"bedrooms" varchar,
  	"bathrooms" varchar,
  	"closets" varchar,
  	"intro_html" varchar,
  	"hero_photo_media_id" integer,
  	"hero_photo" varchar,
  	"plan_url_media_id" integer,
  	"plan_url" varchar,
  	"plan_alt" varchar,
  	"designer_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_model_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_model_pages_v_version_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url_media_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_model_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_path" varchar,
  	"version_name" varchar,
  	"version_area" varchar,
  	"version_bedrooms" varchar,
  	"version_bathrooms" varchar,
  	"version_closets" varchar,
  	"version_intro_html" varchar,
  	"version_hero_photo_media_id" integer,
  	"version_hero_photo" varchar,
  	"version_plan_url_media_id" integer,
  	"version_plan_url" varchar,
  	"version_plan_alt" varchar,
  	"version_designer_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__model_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "package_pages_finishes_items_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url_media_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "package_pages_finishes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "package_pages_finishes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "package_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"path" varchar,
  	"name" varchar,
  	"photo_media_id" integer,
  	"photo" varchar,
  	"summary" varchar,
  	"overview" varchar,
  	"reno_overview" varchar,
  	"title" varchar,
  	"reno_title" varchar,
  	"description" varchar,
  	"reno_description" varchar,
  	"share_image_media_id" integer,
  	"share_image" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_package_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_package_pages_v_version_finishes_items_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url_media_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_package_pages_v_version_finishes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_package_pages_v_version_finishes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_package_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_path" varchar,
  	"version_name" varchar,
  	"version_photo_media_id" integer,
  	"version_photo" varchar,
  	"version_summary" varchar,
  	"version_overview" varchar,
  	"version_reno_overview" varchar,
  	"version_title" varchar,
  	"version_reno_title" varchar,
  	"version_description" varchar,
  	"version_reno_description" varchar,
  	"version_share_image_media_id" integer,
  	"version_share_image" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__package_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "faq_sets_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "faq_sets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"site" varchar,
  	"base" varchar,
  	"own_questions" boolean,
  	"name" varchar,
  	"used_on" varchar,
  	"title" varchar,
  	"text" varchar,
  	"contact" varchar,
  	"button" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_faq_sets_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_faq_sets_v_version_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_faq_sets_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_site" varchar,
  	"version_base" varchar,
  	"version_own_questions" boolean,
  	"version_name" varchar,
  	"version_used_on" varchar,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_contact" varchar,
  	"version_button" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__faq_sets_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "google_reviews_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"text" varchar,
  	"photo" varchar
  );
  
  CREATE TABLE "google_reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"franchise" varchar,
  	"key" varchar,
  	"name" varchar,
  	"rating" numeric,
  	"count" numeric,
  	"url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_google_reviews_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_google_reviews_v_version_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"text" varchar,
  	"photo" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_google_reviews_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_franchise" varchar,
  	"version_key" varchar,
  	"version_name" varchar,
  	"version_rating" numeric,
  	"version_count" numeric,
  	"version_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__google_reviews_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_models_fk";
  
  DROP INDEX "payload_locked_documents_rels_models_id_idx";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "landing_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "model_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "package_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faq_sets_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "google_reviews_id" integer;
  ALTER TABLE "landing_pages_areas" ADD CONSTRAINT "landing_pages_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "landing_pages" ADD CONSTRAINT "landing_pages_map_url_media_id_media_id_fk" FOREIGN KEY ("map_url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_landing_pages_v_version_areas" ADD CONSTRAINT "_landing_pages_v_version_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_landing_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_landing_pages_v" ADD CONSTRAINT "_landing_pages_v_parent_id_landing_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."landing_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_landing_pages_v" ADD CONSTRAINT "_landing_pages_v_version_map_url_media_id_media_id_fk" FOREIGN KEY ("version_map_url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "model_pages_styles" ADD CONSTRAINT "model_pages_styles_url_media_id_media_id_fk" FOREIGN KEY ("url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "model_pages_styles" ADD CONSTRAINT "model_pages_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."model_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "model_pages" ADD CONSTRAINT "model_pages_hero_photo_media_id_media_id_fk" FOREIGN KEY ("hero_photo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "model_pages" ADD CONSTRAINT "model_pages_plan_url_media_id_media_id_fk" FOREIGN KEY ("plan_url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_model_pages_v_version_styles" ADD CONSTRAINT "_model_pages_v_version_styles_url_media_id_media_id_fk" FOREIGN KEY ("url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_model_pages_v_version_styles" ADD CONSTRAINT "_model_pages_v_version_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_model_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_model_pages_v" ADD CONSTRAINT "_model_pages_v_parent_id_model_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."model_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_model_pages_v" ADD CONSTRAINT "_model_pages_v_version_hero_photo_media_id_media_id_fk" FOREIGN KEY ("version_hero_photo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_model_pages_v" ADD CONSTRAINT "_model_pages_v_version_plan_url_media_id_media_id_fk" FOREIGN KEY ("version_plan_url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "package_pages_finishes_items_images" ADD CONSTRAINT "package_pages_finishes_items_images_url_media_id_media_id_fk" FOREIGN KEY ("url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "package_pages_finishes_items_images" ADD CONSTRAINT "package_pages_finishes_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."package_pages_finishes_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "package_pages_finishes_items" ADD CONSTRAINT "package_pages_finishes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."package_pages_finishes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "package_pages_finishes" ADD CONSTRAINT "package_pages_finishes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."package_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "package_pages" ADD CONSTRAINT "package_pages_photo_media_id_media_id_fk" FOREIGN KEY ("photo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "package_pages" ADD CONSTRAINT "package_pages_share_image_media_id_media_id_fk" FOREIGN KEY ("share_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_package_pages_v_version_finishes_items_images" ADD CONSTRAINT "_package_pages_v_version_finishes_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_package_pages_v_version_finishes_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_package_pages_v_version_finishes_items_images" ADD CONSTRAINT "_package_pages_v_version_finishes_items_images_url__daa4a92f_fk" FOREIGN KEY ("url_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_package_pages_v_version_finishes_items" ADD CONSTRAINT "_package_pages_v_version_finishes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_package_pages_v_version_finishes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_package_pages_v_version_finishes" ADD CONSTRAINT "_package_pages_v_version_finishes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_package_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_package_pages_v" ADD CONSTRAINT "_package_pages_v_parent_id_package_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."package_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_package_pages_v" ADD CONSTRAINT "_package_pages_v_version_photo_media_id_media_id_fk" FOREIGN KEY ("version_photo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_package_pages_v" ADD CONSTRAINT "_package_pages_v_version_share_image_media_id_media_id_fk" FOREIGN KEY ("version_share_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faq_sets_questions" ADD CONSTRAINT "faq_sets_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faq_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_sets_v_version_questions" ADD CONSTRAINT "_faq_sets_v_version_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faq_sets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_sets_v" ADD CONSTRAINT "_faq_sets_v_parent_id_faq_sets_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faq_sets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "google_reviews_reviews" ADD CONSTRAINT "google_reviews_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."google_reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_google_reviews_v_version_reviews" ADD CONSTRAINT "_google_reviews_v_version_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_google_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_google_reviews_v" ADD CONSTRAINT "_google_reviews_v_parent_id_google_reviews_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."google_reviews"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "landing_pages_areas_order_idx" ON "landing_pages_areas" USING btree ("_order");
  CREATE INDEX "landing_pages_areas_parent_id_idx" ON "landing_pages_areas" USING btree ("_parent_id");
  CREATE INDEX "landing_pages_franchise_idx" ON "landing_pages" USING btree ("franchise");
  CREATE UNIQUE INDEX "landing_pages_key_idx" ON "landing_pages" USING btree ("key");
  CREATE INDEX "landing_pages_map_url_media_idx" ON "landing_pages" USING btree ("map_url_media_id");
  CREATE INDEX "landing_pages_updated_at_idx" ON "landing_pages" USING btree ("updated_at");
  CREATE INDEX "landing_pages_created_at_idx" ON "landing_pages" USING btree ("created_at");
  CREATE INDEX "landing_pages__status_idx" ON "landing_pages" USING btree ("_status");
  CREATE INDEX "_landing_pages_v_version_areas_order_idx" ON "_landing_pages_v_version_areas" USING btree ("_order");
  CREATE INDEX "_landing_pages_v_version_areas_parent_id_idx" ON "_landing_pages_v_version_areas" USING btree ("_parent_id");
  CREATE INDEX "_landing_pages_v_parent_idx" ON "_landing_pages_v" USING btree ("parent_id");
  CREATE INDEX "_landing_pages_v_version_version_franchise_idx" ON "_landing_pages_v" USING btree ("version_franchise");
  CREATE INDEX "_landing_pages_v_version_version_key_idx" ON "_landing_pages_v" USING btree ("version_key");
  CREATE INDEX "_landing_pages_v_version_version_map_url_media_idx" ON "_landing_pages_v" USING btree ("version_map_url_media_id");
  CREATE INDEX "_landing_pages_v_version_version_updated_at_idx" ON "_landing_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_landing_pages_v_version_version_created_at_idx" ON "_landing_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_landing_pages_v_version_version__status_idx" ON "_landing_pages_v" USING btree ("version__status");
  CREATE INDEX "_landing_pages_v_created_at_idx" ON "_landing_pages_v" USING btree ("created_at");
  CREATE INDEX "_landing_pages_v_updated_at_idx" ON "_landing_pages_v" USING btree ("updated_at");
  CREATE INDEX "_landing_pages_v_latest_idx" ON "_landing_pages_v" USING btree ("latest");
  CREATE INDEX "model_pages_styles_order_idx" ON "model_pages_styles" USING btree ("_order");
  CREATE INDEX "model_pages_styles_parent_id_idx" ON "model_pages_styles" USING btree ("_parent_id");
  CREATE INDEX "model_pages_styles_url_media_idx" ON "model_pages_styles" USING btree ("url_media_id");
  CREATE INDEX "model_pages_franchise_idx" ON "model_pages" USING btree ("franchise");
  CREATE UNIQUE INDEX "model_pages_key_idx" ON "model_pages" USING btree ("key");
  CREATE INDEX "model_pages_hero_photo_media_idx" ON "model_pages" USING btree ("hero_photo_media_id");
  CREATE INDEX "model_pages_plan_url_media_idx" ON "model_pages" USING btree ("plan_url_media_id");
  CREATE INDEX "model_pages_updated_at_idx" ON "model_pages" USING btree ("updated_at");
  CREATE INDEX "model_pages_created_at_idx" ON "model_pages" USING btree ("created_at");
  CREATE INDEX "model_pages__status_idx" ON "model_pages" USING btree ("_status");
  CREATE INDEX "_model_pages_v_version_styles_order_idx" ON "_model_pages_v_version_styles" USING btree ("_order");
  CREATE INDEX "_model_pages_v_version_styles_parent_id_idx" ON "_model_pages_v_version_styles" USING btree ("_parent_id");
  CREATE INDEX "_model_pages_v_version_styles_url_media_idx" ON "_model_pages_v_version_styles" USING btree ("url_media_id");
  CREATE INDEX "_model_pages_v_parent_idx" ON "_model_pages_v" USING btree ("parent_id");
  CREATE INDEX "_model_pages_v_version_version_franchise_idx" ON "_model_pages_v" USING btree ("version_franchise");
  CREATE INDEX "_model_pages_v_version_version_key_idx" ON "_model_pages_v" USING btree ("version_key");
  CREATE INDEX "_model_pages_v_version_version_hero_photo_media_idx" ON "_model_pages_v" USING btree ("version_hero_photo_media_id");
  CREATE INDEX "_model_pages_v_version_version_plan_url_media_idx" ON "_model_pages_v" USING btree ("version_plan_url_media_id");
  CREATE INDEX "_model_pages_v_version_version_updated_at_idx" ON "_model_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_model_pages_v_version_version_created_at_idx" ON "_model_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_model_pages_v_version_version__status_idx" ON "_model_pages_v" USING btree ("version__status");
  CREATE INDEX "_model_pages_v_created_at_idx" ON "_model_pages_v" USING btree ("created_at");
  CREATE INDEX "_model_pages_v_updated_at_idx" ON "_model_pages_v" USING btree ("updated_at");
  CREATE INDEX "_model_pages_v_latest_idx" ON "_model_pages_v" USING btree ("latest");
  CREATE INDEX "package_pages_finishes_items_images_order_idx" ON "package_pages_finishes_items_images" USING btree ("_order");
  CREATE INDEX "package_pages_finishes_items_images_parent_id_idx" ON "package_pages_finishes_items_images" USING btree ("_parent_id");
  CREATE INDEX "package_pages_finishes_items_images_url_media_idx" ON "package_pages_finishes_items_images" USING btree ("url_media_id");
  CREATE INDEX "package_pages_finishes_items_order_idx" ON "package_pages_finishes_items" USING btree ("_order");
  CREATE INDEX "package_pages_finishes_items_parent_id_idx" ON "package_pages_finishes_items" USING btree ("_parent_id");
  CREATE INDEX "package_pages_finishes_order_idx" ON "package_pages_finishes" USING btree ("_order");
  CREATE INDEX "package_pages_finishes_parent_id_idx" ON "package_pages_finishes" USING btree ("_parent_id");
  CREATE INDEX "package_pages_franchise_idx" ON "package_pages" USING btree ("franchise");
  CREATE UNIQUE INDEX "package_pages_key_idx" ON "package_pages" USING btree ("key");
  CREATE INDEX "package_pages_photo_media_idx" ON "package_pages" USING btree ("photo_media_id");
  CREATE INDEX "package_pages_share_image_media_idx" ON "package_pages" USING btree ("share_image_media_id");
  CREATE INDEX "package_pages_updated_at_idx" ON "package_pages" USING btree ("updated_at");
  CREATE INDEX "package_pages_created_at_idx" ON "package_pages" USING btree ("created_at");
  CREATE INDEX "package_pages__status_idx" ON "package_pages" USING btree ("_status");
  CREATE INDEX "_package_pages_v_version_finishes_items_images_order_idx" ON "_package_pages_v_version_finishes_items_images" USING btree ("_order");
  CREATE INDEX "_package_pages_v_version_finishes_items_images_parent_id_idx" ON "_package_pages_v_version_finishes_items_images" USING btree ("_parent_id");
  CREATE INDEX "_package_pages_v_version_finishes_items_images_url_media_idx" ON "_package_pages_v_version_finishes_items_images" USING btree ("url_media_id");
  CREATE INDEX "_package_pages_v_version_finishes_items_order_idx" ON "_package_pages_v_version_finishes_items" USING btree ("_order");
  CREATE INDEX "_package_pages_v_version_finishes_items_parent_id_idx" ON "_package_pages_v_version_finishes_items" USING btree ("_parent_id");
  CREATE INDEX "_package_pages_v_version_finishes_order_idx" ON "_package_pages_v_version_finishes" USING btree ("_order");
  CREATE INDEX "_package_pages_v_version_finishes_parent_id_idx" ON "_package_pages_v_version_finishes" USING btree ("_parent_id");
  CREATE INDEX "_package_pages_v_parent_idx" ON "_package_pages_v" USING btree ("parent_id");
  CREATE INDEX "_package_pages_v_version_version_franchise_idx" ON "_package_pages_v" USING btree ("version_franchise");
  CREATE INDEX "_package_pages_v_version_version_key_idx" ON "_package_pages_v" USING btree ("version_key");
  CREATE INDEX "_package_pages_v_version_version_photo_media_idx" ON "_package_pages_v" USING btree ("version_photo_media_id");
  CREATE INDEX "_package_pages_v_version_version_share_image_media_idx" ON "_package_pages_v" USING btree ("version_share_image_media_id");
  CREATE INDEX "_package_pages_v_version_version_updated_at_idx" ON "_package_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_package_pages_v_version_version_created_at_idx" ON "_package_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_package_pages_v_version_version__status_idx" ON "_package_pages_v" USING btree ("version__status");
  CREATE INDEX "_package_pages_v_created_at_idx" ON "_package_pages_v" USING btree ("created_at");
  CREATE INDEX "_package_pages_v_updated_at_idx" ON "_package_pages_v" USING btree ("updated_at");
  CREATE INDEX "_package_pages_v_latest_idx" ON "_package_pages_v" USING btree ("latest");
  CREATE INDEX "faq_sets_questions_order_idx" ON "faq_sets_questions" USING btree ("_order");
  CREATE INDEX "faq_sets_questions_parent_id_idx" ON "faq_sets_questions" USING btree ("_parent_id");
  CREATE INDEX "faq_sets_franchise_idx" ON "faq_sets" USING btree ("franchise");
  CREATE UNIQUE INDEX "faq_sets_key_idx" ON "faq_sets" USING btree ("key");
  CREATE INDEX "faq_sets_updated_at_idx" ON "faq_sets" USING btree ("updated_at");
  CREATE INDEX "faq_sets_created_at_idx" ON "faq_sets" USING btree ("created_at");
  CREATE INDEX "faq_sets__status_idx" ON "faq_sets" USING btree ("_status");
  CREATE INDEX "_faq_sets_v_version_questions_order_idx" ON "_faq_sets_v_version_questions" USING btree ("_order");
  CREATE INDEX "_faq_sets_v_version_questions_parent_id_idx" ON "_faq_sets_v_version_questions" USING btree ("_parent_id");
  CREATE INDEX "_faq_sets_v_parent_idx" ON "_faq_sets_v" USING btree ("parent_id");
  CREATE INDEX "_faq_sets_v_version_version_franchise_idx" ON "_faq_sets_v" USING btree ("version_franchise");
  CREATE INDEX "_faq_sets_v_version_version_key_idx" ON "_faq_sets_v" USING btree ("version_key");
  CREATE INDEX "_faq_sets_v_version_version_updated_at_idx" ON "_faq_sets_v" USING btree ("version_updated_at");
  CREATE INDEX "_faq_sets_v_version_version_created_at_idx" ON "_faq_sets_v" USING btree ("version_created_at");
  CREATE INDEX "_faq_sets_v_version_version__status_idx" ON "_faq_sets_v" USING btree ("version__status");
  CREATE INDEX "_faq_sets_v_created_at_idx" ON "_faq_sets_v" USING btree ("created_at");
  CREATE INDEX "_faq_sets_v_updated_at_idx" ON "_faq_sets_v" USING btree ("updated_at");
  CREATE INDEX "_faq_sets_v_latest_idx" ON "_faq_sets_v" USING btree ("latest");
  CREATE INDEX "google_reviews_reviews_order_idx" ON "google_reviews_reviews" USING btree ("_order");
  CREATE INDEX "google_reviews_reviews_parent_id_idx" ON "google_reviews_reviews" USING btree ("_parent_id");
  CREATE INDEX "google_reviews_franchise_idx" ON "google_reviews" USING btree ("franchise");
  CREATE UNIQUE INDEX "google_reviews_key_idx" ON "google_reviews" USING btree ("key");
  CREATE INDEX "google_reviews_updated_at_idx" ON "google_reviews" USING btree ("updated_at");
  CREATE INDEX "google_reviews_created_at_idx" ON "google_reviews" USING btree ("created_at");
  CREATE INDEX "google_reviews__status_idx" ON "google_reviews" USING btree ("_status");
  CREATE INDEX "_google_reviews_v_version_reviews_order_idx" ON "_google_reviews_v_version_reviews" USING btree ("_order");
  CREATE INDEX "_google_reviews_v_version_reviews_parent_id_idx" ON "_google_reviews_v_version_reviews" USING btree ("_parent_id");
  CREATE INDEX "_google_reviews_v_parent_idx" ON "_google_reviews_v" USING btree ("parent_id");
  CREATE INDEX "_google_reviews_v_version_version_franchise_idx" ON "_google_reviews_v" USING btree ("version_franchise");
  CREATE INDEX "_google_reviews_v_version_version_key_idx" ON "_google_reviews_v" USING btree ("version_key");
  CREATE INDEX "_google_reviews_v_version_version_updated_at_idx" ON "_google_reviews_v" USING btree ("version_updated_at");
  CREATE INDEX "_google_reviews_v_version_version_created_at_idx" ON "_google_reviews_v" USING btree ("version_created_at");
  CREATE INDEX "_google_reviews_v_version_version__status_idx" ON "_google_reviews_v" USING btree ("version__status");
  CREATE INDEX "_google_reviews_v_created_at_idx" ON "_google_reviews_v" USING btree ("created_at");
  CREATE INDEX "_google_reviews_v_updated_at_idx" ON "_google_reviews_v" USING btree ("updated_at");
  CREATE INDEX "_google_reviews_v_latest_idx" ON "_google_reviews_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_landing_pages_fk" FOREIGN KEY ("landing_pages_id") REFERENCES "public"."landing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_model_pages_fk" FOREIGN KEY ("model_pages_id") REFERENCES "public"."model_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_package_pages_fk" FOREIGN KEY ("package_pages_id") REFERENCES "public"."package_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faq_sets_fk" FOREIGN KEY ("faq_sets_id") REFERENCES "public"."faq_sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_google_reviews_fk" FOREIGN KEY ("google_reviews_id") REFERENCES "public"."google_reviews"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_landing_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("landing_pages_id");
  CREATE INDEX "payload_locked_documents_rels_model_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("model_pages_id");
  CREATE INDEX "payload_locked_documents_rels_package_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("package_pages_id");
  CREATE INDEX "payload_locked_documents_rels_faq_sets_id_idx" ON "payload_locked_documents_rels" USING btree ("faq_sets_id");
  CREATE INDEX "payload_locked_documents_rels_google_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("google_reviews_id");
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "models_id";
`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "landing_pages_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "landing_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_landing_pages_v_version_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_landing_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "model_pages_styles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "model_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_model_pages_v_version_styles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_model_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "package_pages_finishes_items_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "package_pages_finishes_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "package_pages_finishes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "package_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_package_pages_v_version_finishes_items_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_package_pages_v_version_finishes_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_package_pages_v_version_finishes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_package_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faq_sets_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faq_sets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faq_sets_v_version_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faq_sets_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "google_reviews_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "google_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_google_reviews_v_version_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_google_reviews_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "landing_pages_areas" CASCADE;
  DROP TABLE "landing_pages" CASCADE;
  DROP TABLE "_landing_pages_v_version_areas" CASCADE;
  DROP TABLE "_landing_pages_v" CASCADE;
  DROP TABLE "model_pages_styles" CASCADE;
  DROP TABLE "model_pages" CASCADE;
  DROP TABLE "_model_pages_v_version_styles" CASCADE;
  DROP TABLE "_model_pages_v" CASCADE;
  DROP TABLE "package_pages_finishes_items_images" CASCADE;
  DROP TABLE "package_pages_finishes_items" CASCADE;
  DROP TABLE "package_pages_finishes" CASCADE;
  DROP TABLE "package_pages" CASCADE;
  DROP TABLE "_package_pages_v_version_finishes_items_images" CASCADE;
  DROP TABLE "_package_pages_v_version_finishes_items" CASCADE;
  DROP TABLE "_package_pages_v_version_finishes" CASCADE;
  DROP TABLE "_package_pages_v" CASCADE;
  DROP TABLE "faq_sets_questions" CASCADE;
  DROP TABLE "faq_sets" CASCADE;
  DROP TABLE "_faq_sets_v_version_questions" CASCADE;
  DROP TABLE "_faq_sets_v" CASCADE;
  DROP TABLE "google_reviews_reviews" CASCADE;
  DROP TABLE "google_reviews" CASCADE;
  DROP TABLE "_google_reviews_v_version_reviews" CASCADE;
  DROP TABLE "_google_reviews_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_landing_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_model_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_package_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_faq_sets_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_google_reviews_fk";
  
  DROP INDEX "payload_locked_documents_rels_landing_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_model_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_package_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_faq_sets_id_idx";
  DROP INDEX "payload_locked_documents_rels_google_reviews_id_idx";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "models_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_models_fk" FOREIGN KEY ("models_id") REFERENCES "public"."models"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_models_id_idx" ON "payload_locked_documents_rels" USING btree ("models_id");
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "landing_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "model_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "package_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faq_sets_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "google_reviews_id";
  DROP TYPE "public"."enum_landing_pages_status";
  DROP TYPE "public"."enum__landing_pages_v_version_status";
  DROP TYPE "public"."enum_model_pages_status";
  DROP TYPE "public"."enum__model_pages_v_version_status";
  DROP TYPE "public"."enum_package_pages_status";
  DROP TYPE "public"."enum__package_pages_v_version_status";
  DROP TYPE "public"."enum_faq_sets_status";
  DROP TYPE "public"."enum__faq_sets_v_version_status";
  DROP TYPE "public"."enum_google_reviews_status";
  DROP TYPE "public"."enum__google_reviews_v_version_status";`)
}

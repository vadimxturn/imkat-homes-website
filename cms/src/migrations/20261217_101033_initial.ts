import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_city_layout" AS ENUM('7699', '29170', '29183');
  CREATE TYPE "public"."tag_7699_hero_title" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_trusted_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_trusted_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_stats_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_models_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_models_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading5" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading6" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading7" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading8" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_reasons_heading9" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_types_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_walkthrough_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_regulations_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_projects_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading5" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading6" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_process_heading7" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading5" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading6" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading7" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading8" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading9" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_compare_heading10" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_financing_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_dream_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_dream_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_7699_faq_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_hero_title" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_trusted_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_regulations_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_types_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_types_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_types_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_types_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_cost_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_process_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_reasons_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_reasons_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_reasons_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_reasons_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_reasons_heading5" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29170_estimate_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_hero_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_hero_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_coverage_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_coverage_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_coverage_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_directory_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_why_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_why_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_why_heading3" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_why_heading4" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_why_heading5" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_oneTeam_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_oneTeam_heading2" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."tag_29183_estimate_heading1" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span');
  CREATE TYPE "public"."enum_city_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__city_v_version_layout" AS ENUM('7699', '29170', '29183');
  CREATE TYPE "public"."enum__city_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'author');
  CREATE TABLE "city_content_l7699_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_compare_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_compare_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_compare_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_compare_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_compare_list5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_financing_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_dream_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l7699_faq_questions_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"open" boolean,
  	"item" varchar,
  	"container" varchar,
  	"widget" varchar
  );
  
  CREATE TABLE "city_content_l29170_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29170_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29170_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29170_hero_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29183_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29183_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_content_l29183_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"path" varchar,
  	"layout" "enum_city_layout",
  	"file" varchar,
  	"file_sha" varchar,
  	"source" varchar,
  	"content_l7699_hero_text1" varchar,
  	"content_l7699_hero_title_html" varchar,
  	"content_l7699_hero_title_tag" "tag_7699_hero_title",
  	"content_l7699_hero_text2" varchar,
  	"content_l7699_hero_text3" varchar,
  	"content_l7699_hero_button1_label" varchar,
  	"content_l7699_hero_button1_href" varchar,
  	"content_l7699_hero_photo1_src" varchar,
  	"content_l7699_hero_photo1_alt" varchar,
  	"content_l7699_hero_button2_label" varchar,
  	"content_l7699_hero_button2_href" varchar,
  	"content_l7699_trusted_heading1_html" varchar,
  	"content_l7699_trusted_heading1_tag" "tag_7699_trusted_heading1",
  	"content_l7699_trusted_heading2_html" varchar,
  	"content_l7699_trusted_heading2_tag" "tag_7699_trusted_heading2",
  	"content_l7699_trusted_text1" varchar,
  	"content_l7699_trusted_box1_title" varchar,
  	"content_l7699_trusted_box1_description" varchar,
  	"content_l7699_trusted_box2_title" varchar,
  	"content_l7699_trusted_box2_description" varchar,
  	"content_l7699_trusted_box3_title" varchar,
  	"content_l7699_trusted_box3_description" varchar,
  	"content_l7699_stats_heading1_html" varchar,
  	"content_l7699_stats_heading1_tag" "tag_7699_stats_heading1",
  	"content_l7699_stats_photo1_src" varchar,
  	"content_l7699_stats_photo1_alt" varchar,
  	"content_l7699_stats_photo2_src" varchar,
  	"content_l7699_stats_photo2_alt" varchar,
  	"content_l7699_stats_photo3_src" varchar,
  	"content_l7699_stats_photo3_alt" varchar,
  	"content_l7699_stats_photo4_src" varchar,
  	"content_l7699_stats_photo4_alt" varchar,
  	"content_l7699_stats_counter1_title" varchar,
  	"content_l7699_stats_counter1_prefix" varchar,
  	"content_l7699_stats_counter1_from" varchar,
  	"content_l7699_stats_counter1_to" varchar,
  	"content_l7699_stats_counter1_duration" varchar,
  	"content_l7699_stats_counter1_delimiter" varchar,
  	"content_l7699_stats_counter1_shown" varchar,
  	"content_l7699_stats_counter1_suffix" varchar,
  	"content_l7699_stats_counter2_title" varchar,
  	"content_l7699_stats_counter2_prefix" varchar,
  	"content_l7699_stats_counter2_from" varchar,
  	"content_l7699_stats_counter2_to" varchar,
  	"content_l7699_stats_counter2_duration" varchar,
  	"content_l7699_stats_counter2_delimiter" varchar,
  	"content_l7699_stats_counter2_shown" varchar,
  	"content_l7699_stats_counter2_suffix" varchar,
  	"content_l7699_models_heading1_html" varchar,
  	"content_l7699_models_heading1_tag" "tag_7699_models_heading1",
  	"content_l7699_models_heading2_html" varchar,
  	"content_l7699_models_heading2_tag" "tag_7699_models_heading2",
  	"content_l7699_models_text1" varchar,
  	"content_l7699_models_models" jsonb,
  	"content_l7699_calculator_calculator" jsonb,
  	"content_l7699_slideshow_html1" varchar,
  	"content_l7699_reasons_text1" varchar,
  	"content_l7699_reasons_heading1_html" varchar,
  	"content_l7699_reasons_heading1_tag" "tag_7699_reasons_heading1",
  	"content_l7699_reasons_text2" varchar,
  	"content_l7699_reasons_heading2_html" varchar,
  	"content_l7699_reasons_heading2_tag" "tag_7699_reasons_heading2",
  	"content_l7699_reasons_text3" varchar,
  	"content_l7699_reasons_heading3_html" varchar,
  	"content_l7699_reasons_heading3_tag" "tag_7699_reasons_heading3",
  	"content_l7699_reasons_text4" varchar,
  	"content_l7699_reasons_photo1_src" varchar,
  	"content_l7699_reasons_photo1_alt" varchar,
  	"content_l7699_reasons_photo2_src" varchar,
  	"content_l7699_reasons_photo2_alt" varchar,
  	"content_l7699_reasons_heading4_html" varchar,
  	"content_l7699_reasons_heading4_tag" "tag_7699_reasons_heading4",
  	"content_l7699_reasons_text5" varchar,
  	"content_l7699_reasons_heading5_html" varchar,
  	"content_l7699_reasons_heading5_tag" "tag_7699_reasons_heading5",
  	"content_l7699_reasons_text6" varchar,
  	"content_l7699_reasons_heading6_html" varchar,
  	"content_l7699_reasons_heading6_tag" "tag_7699_reasons_heading6",
  	"content_l7699_reasons_text7" varchar,
  	"content_l7699_reasons_heading7_html" varchar,
  	"content_l7699_reasons_heading7_tag" "tag_7699_reasons_heading7",
  	"content_l7699_reasons_text8" varchar,
  	"content_l7699_reasons_heading8_html" varchar,
  	"content_l7699_reasons_heading8_tag" "tag_7699_reasons_heading8",
  	"content_l7699_reasons_text9" varchar,
  	"content_l7699_reasons_heading9_html" varchar,
  	"content_l7699_reasons_heading9_tag" "tag_7699_reasons_heading9",
  	"content_l7699_reasons_text10" varchar,
  	"content_l7699_types_text1" varchar,
  	"content_l7699_types_heading1_html" varchar,
  	"content_l7699_types_heading1_tag" "tag_7699_types_heading1",
  	"content_l7699_types_text2" varchar,
  	"content_l7699_types_photo1_src" varchar,
  	"content_l7699_types_photo1_alt" varchar,
  	"content_l7699_types_box1_title" varchar,
  	"content_l7699_types_box1_description" varchar,
  	"content_l7699_types_box2_title" varchar,
  	"content_l7699_types_box2_description" varchar,
  	"content_l7699_types_box3_title" varchar,
  	"content_l7699_types_box3_description" varchar,
  	"content_l7699_walkthrough_text1" varchar,
  	"content_l7699_walkthrough_heading1_html" varchar,
  	"content_l7699_walkthrough_heading1_tag" "tag_7699_walkthrough_heading1",
  	"content_l7699_walkthrough_text2" varchar,
  	"content_l7699_walkthrough_button1_label" varchar,
  	"content_l7699_walkthrough_button1_href" varchar,
  	"content_l7699_regulations_text1" varchar,
  	"content_l7699_regulations_heading1_html" varchar,
  	"content_l7699_regulations_heading1_tag" "tag_7699_regulations_heading1",
  	"content_l7699_regulations_text2" varchar,
  	"content_l7699_regulations_box1_title" varchar,
  	"content_l7699_regulations_box1_description" varchar,
  	"content_l7699_regulations_box2_title" varchar,
  	"content_l7699_regulations_box2_description" varchar,
  	"content_l7699_regulations_box3_title" varchar,
  	"content_l7699_regulations_box3_description" varchar,
  	"content_l7699_regulations_box4_title" varchar,
  	"content_l7699_regulations_box4_description" varchar,
  	"content_l7699_regulations_box5_title" varchar,
  	"content_l7699_regulations_box5_description" varchar,
  	"content_l7699_regulations_box6_title" varchar,
  	"content_l7699_regulations_box6_description" varchar,
  	"content_l7699_projects_text1" varchar,
  	"content_l7699_projects_heading1_html" varchar,
  	"content_l7699_projects_heading1_tag" "tag_7699_projects_heading1",
  	"content_l7699_projects_text2" varchar,
  	"content_l7699_projects_projects" jsonb,
  	"content_l7699_process_text1" varchar,
  	"content_l7699_process_heading1_html" varchar,
  	"content_l7699_process_heading1_tag" "tag_7699_process_heading1",
  	"content_l7699_process_text2" varchar,
  	"content_l7699_process_photo1_src" varchar,
  	"content_l7699_process_photo1_alt" varchar,
  	"content_l7699_process_heading2_html" varchar,
  	"content_l7699_process_heading2_tag" "tag_7699_process_heading2",
  	"content_l7699_process_text3" varchar,
  	"content_l7699_process_photo2_src" varchar,
  	"content_l7699_process_photo2_alt" varchar,
  	"content_l7699_process_heading3_html" varchar,
  	"content_l7699_process_heading3_tag" "tag_7699_process_heading3",
  	"content_l7699_process_text4" varchar,
  	"content_l7699_process_photo3_src" varchar,
  	"content_l7699_process_photo3_alt" varchar,
  	"content_l7699_process_heading4_html" varchar,
  	"content_l7699_process_heading4_tag" "tag_7699_process_heading4",
  	"content_l7699_process_text5" varchar,
  	"content_l7699_process_photo4_src" varchar,
  	"content_l7699_process_photo4_alt" varchar,
  	"content_l7699_process_heading5_html" varchar,
  	"content_l7699_process_heading5_tag" "tag_7699_process_heading5",
  	"content_l7699_process_text6" varchar,
  	"content_l7699_process_heading6_html" varchar,
  	"content_l7699_process_heading6_tag" "tag_7699_process_heading6",
  	"content_l7699_process_heading7_html" varchar,
  	"content_l7699_process_heading7_tag" "tag_7699_process_heading7",
  	"content_l7699_compare_text1" varchar,
  	"content_l7699_compare_heading1_html" varchar,
  	"content_l7699_compare_heading1_tag" "tag_7699_compare_heading1",
  	"content_l7699_compare_text2" varchar,
  	"content_l7699_compare_heading2_html" varchar,
  	"content_l7699_compare_heading2_tag" "tag_7699_compare_heading2",
  	"content_l7699_compare_heading3_html" varchar,
  	"content_l7699_compare_heading3_tag" "tag_7699_compare_heading3",
  	"content_l7699_compare_heading4_html" varchar,
  	"content_l7699_compare_heading4_tag" "tag_7699_compare_heading4",
  	"content_l7699_compare_heading5_html" varchar,
  	"content_l7699_compare_heading5_tag" "tag_7699_compare_heading5",
  	"content_l7699_compare_heading6_html" varchar,
  	"content_l7699_compare_heading6_tag" "tag_7699_compare_heading6",
  	"content_l7699_compare_heading7_html" varchar,
  	"content_l7699_compare_heading7_tag" "tag_7699_compare_heading7",
  	"content_l7699_compare_heading8_html" varchar,
  	"content_l7699_compare_heading8_tag" "tag_7699_compare_heading8",
  	"content_l7699_compare_icon1" jsonb,
  	"content_l7699_compare_heading9_html" varchar,
  	"content_l7699_compare_heading9_tag" "tag_7699_compare_heading9",
  	"content_l7699_compare_icon2" jsonb,
  	"content_l7699_compare_photo1_src" varchar,
  	"content_l7699_compare_photo1_alt" varchar,
  	"content_l7699_compare_heading10_html" varchar,
  	"content_l7699_compare_heading10_tag" "tag_7699_compare_heading10",
  	"content_l7699_compare_button1_label" varchar,
  	"content_l7699_compare_button1_href" varchar,
  	"content_l7699_compare_photo2_src" varchar,
  	"content_l7699_compare_photo2_alt" varchar,
  	"content_l7699_compare_text3" varchar,
  	"content_l7699_marquee_html1" varchar,
  	"content_l7699_financing_text1" varchar,
  	"content_l7699_financing_heading1_html" varchar,
  	"content_l7699_financing_heading1_tag" "tag_7699_financing_heading1",
  	"content_l7699_financing_text2" varchar,
  	"content_l7699_financing_button1_label" varchar,
  	"content_l7699_financing_button1_href" varchar,
  	"content_l7699_reviews_html1" varchar,
  	"content_l7699_dream_photo1_src" varchar,
  	"content_l7699_dream_photo1_alt" varchar,
  	"content_l7699_dream_heading1_html" varchar,
  	"content_l7699_dream_heading1_tag" "tag_7699_dream_heading1",
  	"content_l7699_dream_text1" varchar,
  	"content_l7699_dream_button1_label" varchar,
  	"content_l7699_dream_button1_href" varchar,
  	"content_l7699_dream_heading2_html" varchar,
  	"content_l7699_dream_heading2_tag" "tag_7699_dream_heading2",
  	"content_l7699_faq_heading1_html" varchar,
  	"content_l7699_faq_heading1_tag" "tag_7699_faq_heading1",
  	"content_l7699_faq_text1" varchar,
  	"content_l7699_faq_text2" varchar,
  	"content_l7699_faq_button1_label" varchar,
  	"content_l7699_faq_button1_href" varchar,
  	"content_l29170_hero_text1" varchar,
  	"content_l29170_hero_title_html" varchar,
  	"content_l29170_hero_title_tag" "tag_29170_hero_title",
  	"content_l29170_hero_text2" varchar,
  	"content_l29170_hero_button1_label" varchar,
  	"content_l29170_hero_button1_href" varchar,
  	"content_l29170_hero_photo1_src" varchar,
  	"content_l29170_hero_photo1_alt" varchar,
  	"content_l29170_hero_button2_label" varchar,
  	"content_l29170_hero_button2_href" varchar,
  	"content_l29170_trusted_heading1_html" varchar,
  	"content_l29170_trusted_heading1_tag" "tag_29170_trusted_heading1",
  	"content_l29170_trusted_text1" varchar,
  	"content_l29170_trusted_photo1_src" varchar,
  	"content_l29170_trusted_photo1_alt" varchar,
  	"content_l29170_trusted_photo2_src" varchar,
  	"content_l29170_trusted_photo2_alt" varchar,
  	"content_l29170_trusted_photo3_src" varchar,
  	"content_l29170_trusted_photo3_alt" varchar,
  	"content_l29170_trusted_photo4_src" varchar,
  	"content_l29170_trusted_photo4_alt" varchar,
  	"content_l29170_trusted_counter1_title" varchar,
  	"content_l29170_trusted_counter1_prefix" varchar,
  	"content_l29170_trusted_counter1_from" varchar,
  	"content_l29170_trusted_counter1_to" varchar,
  	"content_l29170_trusted_counter1_duration" varchar,
  	"content_l29170_trusted_counter1_delimiter" varchar,
  	"content_l29170_trusted_counter1_shown" varchar,
  	"content_l29170_trusted_counter1_suffix" varchar,
  	"content_l29170_trusted_counter2_title" varchar,
  	"content_l29170_trusted_counter2_prefix" varchar,
  	"content_l29170_trusted_counter2_from" varchar,
  	"content_l29170_trusted_counter2_to" varchar,
  	"content_l29170_trusted_counter2_duration" varchar,
  	"content_l29170_trusted_counter2_delimiter" varchar,
  	"content_l29170_trusted_counter2_shown" varchar,
  	"content_l29170_trusted_counter2_suffix" varchar,
  	"content_l29170_regulations_photo1_src" varchar,
  	"content_l29170_regulations_photo1_alt" varchar,
  	"content_l29170_regulations_heading1_html" varchar,
  	"content_l29170_regulations_heading1_tag" "tag_29170_regulations_heading1",
  	"content_l29170_regulations_text1" varchar,
  	"content_l29170_types_text1" varchar,
  	"content_l29170_types_heading1_html" varchar,
  	"content_l29170_types_heading1_tag" "tag_29170_types_heading1",
  	"content_l29170_types_text2" varchar,
  	"content_l29170_types_heading2_html" varchar,
  	"content_l29170_types_heading2_tag" "tag_29170_types_heading2",
  	"content_l29170_types_text3" varchar,
  	"content_l29170_types_heading3_html" varchar,
  	"content_l29170_types_heading3_tag" "tag_29170_types_heading3",
  	"content_l29170_types_text4" varchar,
  	"content_l29170_types_heading4_html" varchar,
  	"content_l29170_types_heading4_tag" "tag_29170_types_heading4",
  	"content_l29170_types_text5" varchar,
  	"content_l29170_cost_heading1_html" varchar,
  	"content_l29170_cost_heading1_tag" "tag_29170_cost_heading1",
  	"content_l29170_cost_text1" varchar,
  	"content_l29170_cost_button1_label" varchar,
  	"content_l29170_cost_button1_href" varchar,
  	"content_l29170_projects_projects" jsonb,
  	"content_l29170_process_text1" varchar,
  	"content_l29170_process_heading1_html" varchar,
  	"content_l29170_process_heading1_tag" "tag_29170_process_heading1",
  	"content_l29170_process_text2" varchar,
  	"content_l29170_process_photo1_src" varchar,
  	"content_l29170_process_photo1_alt" varchar,
  	"content_l29170_reasons_text1" varchar,
  	"content_l29170_reasons_heading1_html" varchar,
  	"content_l29170_reasons_heading1_tag" "tag_29170_reasons_heading1",
  	"content_l29170_reasons_photo1_src" varchar,
  	"content_l29170_reasons_photo1_alt" varchar,
  	"content_l29170_reasons_photo2_src" varchar,
  	"content_l29170_reasons_photo2_alt" varchar,
  	"content_l29170_reasons_photo3_src" varchar,
  	"content_l29170_reasons_photo3_alt" varchar,
  	"content_l29170_reasons_text2" varchar,
  	"content_l29170_reasons_photo4_src" varchar,
  	"content_l29170_reasons_photo4_alt" varchar,
  	"content_l29170_reasons_heading2_html" varchar,
  	"content_l29170_reasons_heading2_tag" "tag_29170_reasons_heading2",
  	"content_l29170_reasons_text3" varchar,
  	"content_l29170_reasons_photo5_src" varchar,
  	"content_l29170_reasons_photo5_alt" varchar,
  	"content_l29170_reasons_heading3_html" varchar,
  	"content_l29170_reasons_heading3_tag" "tag_29170_reasons_heading3",
  	"content_l29170_reasons_text4" varchar,
  	"content_l29170_reasons_photo6_src" varchar,
  	"content_l29170_reasons_photo6_alt" varchar,
  	"content_l29170_reasons_heading4_html" varchar,
  	"content_l29170_reasons_heading4_tag" "tag_29170_reasons_heading4",
  	"content_l29170_reasons_text5" varchar,
  	"content_l29170_reasons_photo7_src" varchar,
  	"content_l29170_reasons_photo7_alt" varchar,
  	"content_l29170_reasons_heading5_html" varchar,
  	"content_l29170_reasons_heading5_tag" "tag_29170_reasons_heading5",
  	"content_l29170_reasons_text6" varchar,
  	"content_l29170_estimate_text1" varchar,
  	"content_l29170_estimate_heading1_html" varchar,
  	"content_l29170_estimate_heading1_tag" "tag_29170_estimate_heading1",
  	"content_l29170_estimate_text2" varchar,
  	"content_l29170_estimate_button1_label" varchar,
  	"content_l29170_estimate_button1_href" varchar,
  	"content_l29183_hero_text1" varchar,
  	"content_l29183_hero_heading1_html" varchar,
  	"content_l29183_hero_heading1_tag" "tag_29183_hero_heading1",
  	"content_l29183_hero_text2" varchar,
  	"content_l29183_hero_text3" varchar,
  	"content_l29183_hero_button1_label" varchar,
  	"content_l29183_hero_button1_href" varchar,
  	"content_l29183_hero_photo1_src" varchar,
  	"content_l29183_hero_photo1_alt" varchar,
  	"content_l29183_hero_heading2_html" varchar,
  	"content_l29183_hero_heading2_tag" "tag_29183_hero_heading2",
  	"content_l29183_coverage_text1" varchar,
  	"content_l29183_coverage_heading1_html" varchar,
  	"content_l29183_coverage_heading1_tag" "tag_29183_coverage_heading1",
  	"content_l29183_coverage_text2" varchar,
  	"content_l29183_coverage_heading2_html" varchar,
  	"content_l29183_coverage_heading2_tag" "tag_29183_coverage_heading2",
  	"content_l29183_coverage_text3" varchar,
  	"content_l29183_coverage_heading3_html" varchar,
  	"content_l29183_coverage_heading3_tag" "tag_29183_coverage_heading3",
  	"content_l29183_coverage_text4" varchar,
  	"content_l29183_directory_text1" varchar,
  	"content_l29183_directory_heading1_html" varchar,
  	"content_l29183_directory_heading1_tag" "tag_29183_directory_heading1",
  	"content_l29183_directory_text2" varchar,
  	"content_l29183_directory_cities" jsonb,
  	"content_l29183_why_text1" varchar,
  	"content_l29183_why_heading1_html" varchar,
  	"content_l29183_why_heading1_tag" "tag_29183_why_heading1",
  	"content_l29183_why_text2" varchar,
  	"content_l29183_why_photo1_src" varchar,
  	"content_l29183_why_photo1_alt" varchar,
  	"content_l29183_why_heading2_html" varchar,
  	"content_l29183_why_heading2_tag" "tag_29183_why_heading2",
  	"content_l29183_why_text3" varchar,
  	"content_l29183_why_photo2_src" varchar,
  	"content_l29183_why_photo2_alt" varchar,
  	"content_l29183_why_heading3_html" varchar,
  	"content_l29183_why_heading3_tag" "tag_29183_why_heading3",
  	"content_l29183_why_text4" varchar,
  	"content_l29183_why_photo3_src" varchar,
  	"content_l29183_why_photo3_alt" varchar,
  	"content_l29183_why_heading4_html" varchar,
  	"content_l29183_why_heading4_tag" "tag_29183_why_heading4",
  	"content_l29183_why_text5" varchar,
  	"content_l29183_why_photo4_src" varchar,
  	"content_l29183_why_photo4_alt" varchar,
  	"content_l29183_why_heading5_html" varchar,
  	"content_l29183_why_heading5_tag" "tag_29183_why_heading5",
  	"content_l29183_why_text6" varchar,
  	"content_l29183_one_team_photo1_src" varchar,
  	"content_l29183_one_team_photo1_alt" varchar,
  	"content_l29183_one_team_photo2_src" varchar,
  	"content_l29183_one_team_photo2_alt" varchar,
  	"content_l29183_one_team_heading1_html" varchar,
  	"content_l29183_one_team_heading1_tag" "tag_29183_oneTeam_heading1",
  	"content_l29183_one_team_text1" varchar,
  	"content_l29183_one_team_photo3_src" varchar,
  	"content_l29183_one_team_photo3_alt" varchar,
  	"content_l29183_one_team_photo4_src" varchar,
  	"content_l29183_one_team_photo4_alt" varchar,
  	"content_l29183_one_team_heading2_html" varchar,
  	"content_l29183_one_team_heading2_tag" "tag_29183_oneTeam_heading2",
  	"content_l29183_one_team_text2" varchar,
  	"content_l29183_estimate_text1" varchar,
  	"content_l29183_estimate_heading1_html" varchar,
  	"content_l29183_estimate_heading1_tag" "tag_29183_estimate_heading1",
  	"content_l29183_estimate_text2" varchar,
  	"content_l29183_estimate_button1_label" varchar,
  	"content_l29183_estimate_button1_href" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_city_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_city_v_version_content_l7699_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_compare_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_compare_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_compare_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_compare_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_compare_list5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_financing_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_dream_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l7699_faq_questions_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"open" boolean,
  	"item" varchar,
  	"container" varchar,
  	"widget" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29170_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29170_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29170_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29170_hero_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29183_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29183_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v_version_content_l29183_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_path" varchar,
  	"version_layout" "enum__city_v_version_layout",
  	"version_file" varchar,
  	"version_file_sha" varchar,
  	"version_source" varchar,
  	"version_content_l7699_hero_text1" varchar,
  	"version_content_l7699_hero_title_html" varchar,
  	"version_content_l7699_hero_title_tag" "tag_7699_hero_title",
  	"version_content_l7699_hero_text2" varchar,
  	"version_content_l7699_hero_text3" varchar,
  	"version_content_l7699_hero_button1_label" varchar,
  	"version_content_l7699_hero_button1_href" varchar,
  	"version_content_l7699_hero_photo1_src" varchar,
  	"version_content_l7699_hero_photo1_alt" varchar,
  	"version_content_l7699_hero_button2_label" varchar,
  	"version_content_l7699_hero_button2_href" varchar,
  	"version_content_l7699_trusted_heading1_html" varchar,
  	"version_content_l7699_trusted_heading1_tag" "tag_7699_trusted_heading1",
  	"version_content_l7699_trusted_heading2_html" varchar,
  	"version_content_l7699_trusted_heading2_tag" "tag_7699_trusted_heading2",
  	"version_content_l7699_trusted_text1" varchar,
  	"version_content_l7699_trusted_box1_title" varchar,
  	"version_content_l7699_trusted_box1_description" varchar,
  	"version_content_l7699_trusted_box2_title" varchar,
  	"version_content_l7699_trusted_box2_description" varchar,
  	"version_content_l7699_trusted_box3_title" varchar,
  	"version_content_l7699_trusted_box3_description" varchar,
  	"version_content_l7699_stats_heading1_html" varchar,
  	"version_content_l7699_stats_heading1_tag" "tag_7699_stats_heading1",
  	"version_content_l7699_stats_photo1_src" varchar,
  	"version_content_l7699_stats_photo1_alt" varchar,
  	"version_content_l7699_stats_photo2_src" varchar,
  	"version_content_l7699_stats_photo2_alt" varchar,
  	"version_content_l7699_stats_photo3_src" varchar,
  	"version_content_l7699_stats_photo3_alt" varchar,
  	"version_content_l7699_stats_photo4_src" varchar,
  	"version_content_l7699_stats_photo4_alt" varchar,
  	"version_content_l7699_stats_counter1_title" varchar,
  	"version_content_l7699_stats_counter1_prefix" varchar,
  	"version_content_l7699_stats_counter1_from" varchar,
  	"version_content_l7699_stats_counter1_to" varchar,
  	"version_content_l7699_stats_counter1_duration" varchar,
  	"version_content_l7699_stats_counter1_delimiter" varchar,
  	"version_content_l7699_stats_counter1_shown" varchar,
  	"version_content_l7699_stats_counter1_suffix" varchar,
  	"version_content_l7699_stats_counter2_title" varchar,
  	"version_content_l7699_stats_counter2_prefix" varchar,
  	"version_content_l7699_stats_counter2_from" varchar,
  	"version_content_l7699_stats_counter2_to" varchar,
  	"version_content_l7699_stats_counter2_duration" varchar,
  	"version_content_l7699_stats_counter2_delimiter" varchar,
  	"version_content_l7699_stats_counter2_shown" varchar,
  	"version_content_l7699_stats_counter2_suffix" varchar,
  	"version_content_l7699_models_heading1_html" varchar,
  	"version_content_l7699_models_heading1_tag" "tag_7699_models_heading1",
  	"version_content_l7699_models_heading2_html" varchar,
  	"version_content_l7699_models_heading2_tag" "tag_7699_models_heading2",
  	"version_content_l7699_models_text1" varchar,
  	"version_content_l7699_models_models" jsonb,
  	"version_content_l7699_calculator_calculator" jsonb,
  	"version_content_l7699_slideshow_html1" varchar,
  	"version_content_l7699_reasons_text1" varchar,
  	"version_content_l7699_reasons_heading1_html" varchar,
  	"version_content_l7699_reasons_heading1_tag" "tag_7699_reasons_heading1",
  	"version_content_l7699_reasons_text2" varchar,
  	"version_content_l7699_reasons_heading2_html" varchar,
  	"version_content_l7699_reasons_heading2_tag" "tag_7699_reasons_heading2",
  	"version_content_l7699_reasons_text3" varchar,
  	"version_content_l7699_reasons_heading3_html" varchar,
  	"version_content_l7699_reasons_heading3_tag" "tag_7699_reasons_heading3",
  	"version_content_l7699_reasons_text4" varchar,
  	"version_content_l7699_reasons_photo1_src" varchar,
  	"version_content_l7699_reasons_photo1_alt" varchar,
  	"version_content_l7699_reasons_photo2_src" varchar,
  	"version_content_l7699_reasons_photo2_alt" varchar,
  	"version_content_l7699_reasons_heading4_html" varchar,
  	"version_content_l7699_reasons_heading4_tag" "tag_7699_reasons_heading4",
  	"version_content_l7699_reasons_text5" varchar,
  	"version_content_l7699_reasons_heading5_html" varchar,
  	"version_content_l7699_reasons_heading5_tag" "tag_7699_reasons_heading5",
  	"version_content_l7699_reasons_text6" varchar,
  	"version_content_l7699_reasons_heading6_html" varchar,
  	"version_content_l7699_reasons_heading6_tag" "tag_7699_reasons_heading6",
  	"version_content_l7699_reasons_text7" varchar,
  	"version_content_l7699_reasons_heading7_html" varchar,
  	"version_content_l7699_reasons_heading7_tag" "tag_7699_reasons_heading7",
  	"version_content_l7699_reasons_text8" varchar,
  	"version_content_l7699_reasons_heading8_html" varchar,
  	"version_content_l7699_reasons_heading8_tag" "tag_7699_reasons_heading8",
  	"version_content_l7699_reasons_text9" varchar,
  	"version_content_l7699_reasons_heading9_html" varchar,
  	"version_content_l7699_reasons_heading9_tag" "tag_7699_reasons_heading9",
  	"version_content_l7699_reasons_text10" varchar,
  	"version_content_l7699_types_text1" varchar,
  	"version_content_l7699_types_heading1_html" varchar,
  	"version_content_l7699_types_heading1_tag" "tag_7699_types_heading1",
  	"version_content_l7699_types_text2" varchar,
  	"version_content_l7699_types_photo1_src" varchar,
  	"version_content_l7699_types_photo1_alt" varchar,
  	"version_content_l7699_types_box1_title" varchar,
  	"version_content_l7699_types_box1_description" varchar,
  	"version_content_l7699_types_box2_title" varchar,
  	"version_content_l7699_types_box2_description" varchar,
  	"version_content_l7699_types_box3_title" varchar,
  	"version_content_l7699_types_box3_description" varchar,
  	"version_content_l7699_walkthrough_text1" varchar,
  	"version_content_l7699_walkthrough_heading1_html" varchar,
  	"version_content_l7699_walkthrough_heading1_tag" "tag_7699_walkthrough_heading1",
  	"version_content_l7699_walkthrough_text2" varchar,
  	"version_content_l7699_walkthrough_button1_label" varchar,
  	"version_content_l7699_walkthrough_button1_href" varchar,
  	"version_content_l7699_regulations_text1" varchar,
  	"version_content_l7699_regulations_heading1_html" varchar,
  	"version_content_l7699_regulations_heading1_tag" "tag_7699_regulations_heading1",
  	"version_content_l7699_regulations_text2" varchar,
  	"version_content_l7699_regulations_box1_title" varchar,
  	"version_content_l7699_regulations_box1_description" varchar,
  	"version_content_l7699_regulations_box2_title" varchar,
  	"version_content_l7699_regulations_box2_description" varchar,
  	"version_content_l7699_regulations_box3_title" varchar,
  	"version_content_l7699_regulations_box3_description" varchar,
  	"version_content_l7699_regulations_box4_title" varchar,
  	"version_content_l7699_regulations_box4_description" varchar,
  	"version_content_l7699_regulations_box5_title" varchar,
  	"version_content_l7699_regulations_box5_description" varchar,
  	"version_content_l7699_regulations_box6_title" varchar,
  	"version_content_l7699_regulations_box6_description" varchar,
  	"version_content_l7699_projects_text1" varchar,
  	"version_content_l7699_projects_heading1_html" varchar,
  	"version_content_l7699_projects_heading1_tag" "tag_7699_projects_heading1",
  	"version_content_l7699_projects_text2" varchar,
  	"version_content_l7699_projects_projects" jsonb,
  	"version_content_l7699_process_text1" varchar,
  	"version_content_l7699_process_heading1_html" varchar,
  	"version_content_l7699_process_heading1_tag" "tag_7699_process_heading1",
  	"version_content_l7699_process_text2" varchar,
  	"version_content_l7699_process_photo1_src" varchar,
  	"version_content_l7699_process_photo1_alt" varchar,
  	"version_content_l7699_process_heading2_html" varchar,
  	"version_content_l7699_process_heading2_tag" "tag_7699_process_heading2",
  	"version_content_l7699_process_text3" varchar,
  	"version_content_l7699_process_photo2_src" varchar,
  	"version_content_l7699_process_photo2_alt" varchar,
  	"version_content_l7699_process_heading3_html" varchar,
  	"version_content_l7699_process_heading3_tag" "tag_7699_process_heading3",
  	"version_content_l7699_process_text4" varchar,
  	"version_content_l7699_process_photo3_src" varchar,
  	"version_content_l7699_process_photo3_alt" varchar,
  	"version_content_l7699_process_heading4_html" varchar,
  	"version_content_l7699_process_heading4_tag" "tag_7699_process_heading4",
  	"version_content_l7699_process_text5" varchar,
  	"version_content_l7699_process_photo4_src" varchar,
  	"version_content_l7699_process_photo4_alt" varchar,
  	"version_content_l7699_process_heading5_html" varchar,
  	"version_content_l7699_process_heading5_tag" "tag_7699_process_heading5",
  	"version_content_l7699_process_text6" varchar,
  	"version_content_l7699_process_heading6_html" varchar,
  	"version_content_l7699_process_heading6_tag" "tag_7699_process_heading6",
  	"version_content_l7699_process_heading7_html" varchar,
  	"version_content_l7699_process_heading7_tag" "tag_7699_process_heading7",
  	"version_content_l7699_compare_text1" varchar,
  	"version_content_l7699_compare_heading1_html" varchar,
  	"version_content_l7699_compare_heading1_tag" "tag_7699_compare_heading1",
  	"version_content_l7699_compare_text2" varchar,
  	"version_content_l7699_compare_heading2_html" varchar,
  	"version_content_l7699_compare_heading2_tag" "tag_7699_compare_heading2",
  	"version_content_l7699_compare_heading3_html" varchar,
  	"version_content_l7699_compare_heading3_tag" "tag_7699_compare_heading3",
  	"version_content_l7699_compare_heading4_html" varchar,
  	"version_content_l7699_compare_heading4_tag" "tag_7699_compare_heading4",
  	"version_content_l7699_compare_heading5_html" varchar,
  	"version_content_l7699_compare_heading5_tag" "tag_7699_compare_heading5",
  	"version_content_l7699_compare_heading6_html" varchar,
  	"version_content_l7699_compare_heading6_tag" "tag_7699_compare_heading6",
  	"version_content_l7699_compare_heading7_html" varchar,
  	"version_content_l7699_compare_heading7_tag" "tag_7699_compare_heading7",
  	"version_content_l7699_compare_heading8_html" varchar,
  	"version_content_l7699_compare_heading8_tag" "tag_7699_compare_heading8",
  	"version_content_l7699_compare_icon1" jsonb,
  	"version_content_l7699_compare_heading9_html" varchar,
  	"version_content_l7699_compare_heading9_tag" "tag_7699_compare_heading9",
  	"version_content_l7699_compare_icon2" jsonb,
  	"version_content_l7699_compare_photo1_src" varchar,
  	"version_content_l7699_compare_photo1_alt" varchar,
  	"version_content_l7699_compare_heading10_html" varchar,
  	"version_content_l7699_compare_heading10_tag" "tag_7699_compare_heading10",
  	"version_content_l7699_compare_button1_label" varchar,
  	"version_content_l7699_compare_button1_href" varchar,
  	"version_content_l7699_compare_photo2_src" varchar,
  	"version_content_l7699_compare_photo2_alt" varchar,
  	"version_content_l7699_compare_text3" varchar,
  	"version_content_l7699_marquee_html1" varchar,
  	"version_content_l7699_financing_text1" varchar,
  	"version_content_l7699_financing_heading1_html" varchar,
  	"version_content_l7699_financing_heading1_tag" "tag_7699_financing_heading1",
  	"version_content_l7699_financing_text2" varchar,
  	"version_content_l7699_financing_button1_label" varchar,
  	"version_content_l7699_financing_button1_href" varchar,
  	"version_content_l7699_reviews_html1" varchar,
  	"version_content_l7699_dream_photo1_src" varchar,
  	"version_content_l7699_dream_photo1_alt" varchar,
  	"version_content_l7699_dream_heading1_html" varchar,
  	"version_content_l7699_dream_heading1_tag" "tag_7699_dream_heading1",
  	"version_content_l7699_dream_text1" varchar,
  	"version_content_l7699_dream_button1_label" varchar,
  	"version_content_l7699_dream_button1_href" varchar,
  	"version_content_l7699_dream_heading2_html" varchar,
  	"version_content_l7699_dream_heading2_tag" "tag_7699_dream_heading2",
  	"version_content_l7699_faq_heading1_html" varchar,
  	"version_content_l7699_faq_heading1_tag" "tag_7699_faq_heading1",
  	"version_content_l7699_faq_text1" varchar,
  	"version_content_l7699_faq_text2" varchar,
  	"version_content_l7699_faq_button1_label" varchar,
  	"version_content_l7699_faq_button1_href" varchar,
  	"version_content_l29170_hero_text1" varchar,
  	"version_content_l29170_hero_title_html" varchar,
  	"version_content_l29170_hero_title_tag" "tag_29170_hero_title",
  	"version_content_l29170_hero_text2" varchar,
  	"version_content_l29170_hero_button1_label" varchar,
  	"version_content_l29170_hero_button1_href" varchar,
  	"version_content_l29170_hero_photo1_src" varchar,
  	"version_content_l29170_hero_photo1_alt" varchar,
  	"version_content_l29170_hero_button2_label" varchar,
  	"version_content_l29170_hero_button2_href" varchar,
  	"version_content_l29170_trusted_heading1_html" varchar,
  	"version_content_l29170_trusted_heading1_tag" "tag_29170_trusted_heading1",
  	"version_content_l29170_trusted_text1" varchar,
  	"version_content_l29170_trusted_photo1_src" varchar,
  	"version_content_l29170_trusted_photo1_alt" varchar,
  	"version_content_l29170_trusted_photo2_src" varchar,
  	"version_content_l29170_trusted_photo2_alt" varchar,
  	"version_content_l29170_trusted_photo3_src" varchar,
  	"version_content_l29170_trusted_photo3_alt" varchar,
  	"version_content_l29170_trusted_photo4_src" varchar,
  	"version_content_l29170_trusted_photo4_alt" varchar,
  	"version_content_l29170_trusted_counter1_title" varchar,
  	"version_content_l29170_trusted_counter1_prefix" varchar,
  	"version_content_l29170_trusted_counter1_from" varchar,
  	"version_content_l29170_trusted_counter1_to" varchar,
  	"version_content_l29170_trusted_counter1_duration" varchar,
  	"version_content_l29170_trusted_counter1_delimiter" varchar,
  	"version_content_l29170_trusted_counter1_shown" varchar,
  	"version_content_l29170_trusted_counter1_suffix" varchar,
  	"version_content_l29170_trusted_counter2_title" varchar,
  	"version_content_l29170_trusted_counter2_prefix" varchar,
  	"version_content_l29170_trusted_counter2_from" varchar,
  	"version_content_l29170_trusted_counter2_to" varchar,
  	"version_content_l29170_trusted_counter2_duration" varchar,
  	"version_content_l29170_trusted_counter2_delimiter" varchar,
  	"version_content_l29170_trusted_counter2_shown" varchar,
  	"version_content_l29170_trusted_counter2_suffix" varchar,
  	"version_content_l29170_regulations_photo1_src" varchar,
  	"version_content_l29170_regulations_photo1_alt" varchar,
  	"version_content_l29170_regulations_heading1_html" varchar,
  	"version_content_l29170_regulations_heading1_tag" "tag_29170_regulations_heading1",
  	"version_content_l29170_regulations_text1" varchar,
  	"version_content_l29170_types_text1" varchar,
  	"version_content_l29170_types_heading1_html" varchar,
  	"version_content_l29170_types_heading1_tag" "tag_29170_types_heading1",
  	"version_content_l29170_types_text2" varchar,
  	"version_content_l29170_types_heading2_html" varchar,
  	"version_content_l29170_types_heading2_tag" "tag_29170_types_heading2",
  	"version_content_l29170_types_text3" varchar,
  	"version_content_l29170_types_heading3_html" varchar,
  	"version_content_l29170_types_heading3_tag" "tag_29170_types_heading3",
  	"version_content_l29170_types_text4" varchar,
  	"version_content_l29170_types_heading4_html" varchar,
  	"version_content_l29170_types_heading4_tag" "tag_29170_types_heading4",
  	"version_content_l29170_types_text5" varchar,
  	"version_content_l29170_cost_heading1_html" varchar,
  	"version_content_l29170_cost_heading1_tag" "tag_29170_cost_heading1",
  	"version_content_l29170_cost_text1" varchar,
  	"version_content_l29170_cost_button1_label" varchar,
  	"version_content_l29170_cost_button1_href" varchar,
  	"version_content_l29170_projects_projects" jsonb,
  	"version_content_l29170_process_text1" varchar,
  	"version_content_l29170_process_heading1_html" varchar,
  	"version_content_l29170_process_heading1_tag" "tag_29170_process_heading1",
  	"version_content_l29170_process_text2" varchar,
  	"version_content_l29170_process_photo1_src" varchar,
  	"version_content_l29170_process_photo1_alt" varchar,
  	"version_content_l29170_reasons_text1" varchar,
  	"version_content_l29170_reasons_heading1_html" varchar,
  	"version_content_l29170_reasons_heading1_tag" "tag_29170_reasons_heading1",
  	"version_content_l29170_reasons_photo1_src" varchar,
  	"version_content_l29170_reasons_photo1_alt" varchar,
  	"version_content_l29170_reasons_photo2_src" varchar,
  	"version_content_l29170_reasons_photo2_alt" varchar,
  	"version_content_l29170_reasons_photo3_src" varchar,
  	"version_content_l29170_reasons_photo3_alt" varchar,
  	"version_content_l29170_reasons_text2" varchar,
  	"version_content_l29170_reasons_photo4_src" varchar,
  	"version_content_l29170_reasons_photo4_alt" varchar,
  	"version_content_l29170_reasons_heading2_html" varchar,
  	"version_content_l29170_reasons_heading2_tag" "tag_29170_reasons_heading2",
  	"version_content_l29170_reasons_text3" varchar,
  	"version_content_l29170_reasons_photo5_src" varchar,
  	"version_content_l29170_reasons_photo5_alt" varchar,
  	"version_content_l29170_reasons_heading3_html" varchar,
  	"version_content_l29170_reasons_heading3_tag" "tag_29170_reasons_heading3",
  	"version_content_l29170_reasons_text4" varchar,
  	"version_content_l29170_reasons_photo6_src" varchar,
  	"version_content_l29170_reasons_photo6_alt" varchar,
  	"version_content_l29170_reasons_heading4_html" varchar,
  	"version_content_l29170_reasons_heading4_tag" "tag_29170_reasons_heading4",
  	"version_content_l29170_reasons_text5" varchar,
  	"version_content_l29170_reasons_photo7_src" varchar,
  	"version_content_l29170_reasons_photo7_alt" varchar,
  	"version_content_l29170_reasons_heading5_html" varchar,
  	"version_content_l29170_reasons_heading5_tag" "tag_29170_reasons_heading5",
  	"version_content_l29170_reasons_text6" varchar,
  	"version_content_l29170_estimate_text1" varchar,
  	"version_content_l29170_estimate_heading1_html" varchar,
  	"version_content_l29170_estimate_heading1_tag" "tag_29170_estimate_heading1",
  	"version_content_l29170_estimate_text2" varchar,
  	"version_content_l29170_estimate_button1_label" varchar,
  	"version_content_l29170_estimate_button1_href" varchar,
  	"version_content_l29183_hero_text1" varchar,
  	"version_content_l29183_hero_heading1_html" varchar,
  	"version_content_l29183_hero_heading1_tag" "tag_29183_hero_heading1",
  	"version_content_l29183_hero_text2" varchar,
  	"version_content_l29183_hero_text3" varchar,
  	"version_content_l29183_hero_button1_label" varchar,
  	"version_content_l29183_hero_button1_href" varchar,
  	"version_content_l29183_hero_photo1_src" varchar,
  	"version_content_l29183_hero_photo1_alt" varchar,
  	"version_content_l29183_hero_heading2_html" varchar,
  	"version_content_l29183_hero_heading2_tag" "tag_29183_hero_heading2",
  	"version_content_l29183_coverage_text1" varchar,
  	"version_content_l29183_coverage_heading1_html" varchar,
  	"version_content_l29183_coverage_heading1_tag" "tag_29183_coverage_heading1",
  	"version_content_l29183_coverage_text2" varchar,
  	"version_content_l29183_coverage_heading2_html" varchar,
  	"version_content_l29183_coverage_heading2_tag" "tag_29183_coverage_heading2",
  	"version_content_l29183_coverage_text3" varchar,
  	"version_content_l29183_coverage_heading3_html" varchar,
  	"version_content_l29183_coverage_heading3_tag" "tag_29183_coverage_heading3",
  	"version_content_l29183_coverage_text4" varchar,
  	"version_content_l29183_directory_text1" varchar,
  	"version_content_l29183_directory_heading1_html" varchar,
  	"version_content_l29183_directory_heading1_tag" "tag_29183_directory_heading1",
  	"version_content_l29183_directory_text2" varchar,
  	"version_content_l29183_directory_cities" jsonb,
  	"version_content_l29183_why_text1" varchar,
  	"version_content_l29183_why_heading1_html" varchar,
  	"version_content_l29183_why_heading1_tag" "tag_29183_why_heading1",
  	"version_content_l29183_why_text2" varchar,
  	"version_content_l29183_why_photo1_src" varchar,
  	"version_content_l29183_why_photo1_alt" varchar,
  	"version_content_l29183_why_heading2_html" varchar,
  	"version_content_l29183_why_heading2_tag" "tag_29183_why_heading2",
  	"version_content_l29183_why_text3" varchar,
  	"version_content_l29183_why_photo2_src" varchar,
  	"version_content_l29183_why_photo2_alt" varchar,
  	"version_content_l29183_why_heading3_html" varchar,
  	"version_content_l29183_why_heading3_tag" "tag_29183_why_heading3",
  	"version_content_l29183_why_text4" varchar,
  	"version_content_l29183_why_photo3_src" varchar,
  	"version_content_l29183_why_photo3_alt" varchar,
  	"version_content_l29183_why_heading4_html" varchar,
  	"version_content_l29183_why_heading4_tag" "tag_29183_why_heading4",
  	"version_content_l29183_why_text5" varchar,
  	"version_content_l29183_why_photo4_src" varchar,
  	"version_content_l29183_why_photo4_alt" varchar,
  	"version_content_l29183_why_heading5_html" varchar,
  	"version_content_l29183_why_heading5_tag" "tag_29183_why_heading5",
  	"version_content_l29183_why_text6" varchar,
  	"version_content_l29183_one_team_photo1_src" varchar,
  	"version_content_l29183_one_team_photo1_alt" varchar,
  	"version_content_l29183_one_team_photo2_src" varchar,
  	"version_content_l29183_one_team_photo2_alt" varchar,
  	"version_content_l29183_one_team_heading1_html" varchar,
  	"version_content_l29183_one_team_heading1_tag" "tag_29183_oneTeam_heading1",
  	"version_content_l29183_one_team_text1" varchar,
  	"version_content_l29183_one_team_photo3_src" varchar,
  	"version_content_l29183_one_team_photo3_alt" varchar,
  	"version_content_l29183_one_team_photo4_src" varchar,
  	"version_content_l29183_one_team_photo4_alt" varchar,
  	"version_content_l29183_one_team_heading2_html" varchar,
  	"version_content_l29183_one_team_heading2_tag" "tag_29183_oneTeam_heading2",
  	"version_content_l29183_one_team_text2" varchar,
  	"version_content_l29183_estimate_text1" varchar,
  	"version_content_l29183_estimate_heading1_html" varchar,
  	"version_content_l29183_estimate_heading1_tag" "tag_29183_estimate_heading1",
  	"version_content_l29183_estimate_text2" varchar,
  	"version_content_l29183_estimate_button1_label" varchar,
  	"version_content_l29183_estimate_button1_href" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__city_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'author' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"city_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "city_content_l7699_hero_list1_items" ADD CONSTRAINT "city_content_l7699_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_hero_list2_items" ADD CONSTRAINT "city_content_l7699_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_hero_list3_items" ADD CONSTRAINT "city_content_l7699_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_compare_list1_items" ADD CONSTRAINT "city_content_l7699_compare_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_compare_list2_items" ADD CONSTRAINT "city_content_l7699_compare_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_compare_list3_items" ADD CONSTRAINT "city_content_l7699_compare_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_compare_list4_items" ADD CONSTRAINT "city_content_l7699_compare_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_compare_list5_items" ADD CONSTRAINT "city_content_l7699_compare_list5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_financing_list1_items" ADD CONSTRAINT "city_content_l7699_financing_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_dream_list1_items" ADD CONSTRAINT "city_content_l7699_dream_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l7699_faq_questions_items" ADD CONSTRAINT "city_content_l7699_faq_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29170_hero_list1_items" ADD CONSTRAINT "city_content_l29170_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29170_hero_list2_items" ADD CONSTRAINT "city_content_l29170_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29170_hero_list3_items" ADD CONSTRAINT "city_content_l29170_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29170_hero_list4_items" ADD CONSTRAINT "city_content_l29170_hero_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29183_hero_list1_items" ADD CONSTRAINT "city_content_l29183_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29183_hero_list2_items" ADD CONSTRAINT "city_content_l29183_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_content_l29183_hero_list3_items" ADD CONSTRAINT "city_content_l29183_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_hero_list1_items" ADD CONSTRAINT "_city_v_version_content_l7699_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_hero_list2_items" ADD CONSTRAINT "_city_v_version_content_l7699_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_hero_list3_items" ADD CONSTRAINT "_city_v_version_content_l7699_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_compare_list1_items" ADD CONSTRAINT "_city_v_version_content_l7699_compare_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_compare_list2_items" ADD CONSTRAINT "_city_v_version_content_l7699_compare_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_compare_list3_items" ADD CONSTRAINT "_city_v_version_content_l7699_compare_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_compare_list4_items" ADD CONSTRAINT "_city_v_version_content_l7699_compare_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_compare_list5_items" ADD CONSTRAINT "_city_v_version_content_l7699_compare_list5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_financing_list1_items" ADD CONSTRAINT "_city_v_version_content_l7699_financing_list1_items_09d149cb_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_dream_list1_items" ADD CONSTRAINT "_city_v_version_content_l7699_dream_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l7699_faq_questions_items" ADD CONSTRAINT "_city_v_version_content_l7699_faq_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29170_hero_list1_items" ADD CONSTRAINT "_city_v_version_content_l29170_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29170_hero_list2_items" ADD CONSTRAINT "_city_v_version_content_l29170_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29170_hero_list3_items" ADD CONSTRAINT "_city_v_version_content_l29170_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29170_hero_list4_items" ADD CONSTRAINT "_city_v_version_content_l29170_hero_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29183_hero_list1_items" ADD CONSTRAINT "_city_v_version_content_l29183_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29183_hero_list2_items" ADD CONSTRAINT "_city_v_version_content_l29183_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v_version_content_l29183_hero_list3_items" ADD CONSTRAINT "_city_v_version_content_l29183_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_v" ADD CONSTRAINT "_city_v_parent_id_city_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."city"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_city_pages_fk" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "city_content_l7699_hero_list1_items_order_idx" ON "city_content_l7699_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_hero_list1_items_parent_id_idx" ON "city_content_l7699_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_hero_list2_items_order_idx" ON "city_content_l7699_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_hero_list2_items_parent_id_idx" ON "city_content_l7699_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_hero_list3_items_order_idx" ON "city_content_l7699_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_hero_list3_items_parent_id_idx" ON "city_content_l7699_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_compare_list1_items_order_idx" ON "city_content_l7699_compare_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_compare_list1_items_parent_id_idx" ON "city_content_l7699_compare_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_compare_list2_items_order_idx" ON "city_content_l7699_compare_list2_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_compare_list2_items_parent_id_idx" ON "city_content_l7699_compare_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_compare_list3_items_order_idx" ON "city_content_l7699_compare_list3_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_compare_list3_items_parent_id_idx" ON "city_content_l7699_compare_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_compare_list4_items_order_idx" ON "city_content_l7699_compare_list4_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_compare_list4_items_parent_id_idx" ON "city_content_l7699_compare_list4_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_compare_list5_items_order_idx" ON "city_content_l7699_compare_list5_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_compare_list5_items_parent_id_idx" ON "city_content_l7699_compare_list5_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_financing_list1_items_order_idx" ON "city_content_l7699_financing_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_financing_list1_items_parent_id_idx" ON "city_content_l7699_financing_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_dream_list1_items_order_idx" ON "city_content_l7699_dream_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_dream_list1_items_parent_id_idx" ON "city_content_l7699_dream_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l7699_faq_questions_items_order_idx" ON "city_content_l7699_faq_questions_items" USING btree ("_order");
  CREATE INDEX "city_content_l7699_faq_questions_items_parent_id_idx" ON "city_content_l7699_faq_questions_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29170_hero_list1_items_order_idx" ON "city_content_l29170_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l29170_hero_list1_items_parent_id_idx" ON "city_content_l29170_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29170_hero_list2_items_order_idx" ON "city_content_l29170_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_content_l29170_hero_list2_items_parent_id_idx" ON "city_content_l29170_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29170_hero_list3_items_order_idx" ON "city_content_l29170_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_content_l29170_hero_list3_items_parent_id_idx" ON "city_content_l29170_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29170_hero_list4_items_order_idx" ON "city_content_l29170_hero_list4_items" USING btree ("_order");
  CREATE INDEX "city_content_l29170_hero_list4_items_parent_id_idx" ON "city_content_l29170_hero_list4_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29183_hero_list1_items_order_idx" ON "city_content_l29183_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_content_l29183_hero_list1_items_parent_id_idx" ON "city_content_l29183_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29183_hero_list2_items_order_idx" ON "city_content_l29183_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_content_l29183_hero_list2_items_parent_id_idx" ON "city_content_l29183_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_content_l29183_hero_list3_items_order_idx" ON "city_content_l29183_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_content_l29183_hero_list3_items_parent_id_idx" ON "city_content_l29183_hero_list3_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "city_path_idx" ON "city" USING btree ("path");
  CREATE INDEX "city_updated_at_idx" ON "city" USING btree ("updated_at");
  CREATE INDEX "city_created_at_idx" ON "city" USING btree ("created_at");
  CREATE INDEX "city__status_idx" ON "city" USING btree ("_status");
  CREATE INDEX "_city_v_version_content_l7699_hero_list1_items_order_idx" ON "_city_v_version_content_l7699_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_hero_list1_items_parent_id_idx" ON "_city_v_version_content_l7699_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_hero_list2_items_order_idx" ON "_city_v_version_content_l7699_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_hero_list2_items_parent_id_idx" ON "_city_v_version_content_l7699_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_hero_list3_items_order_idx" ON "_city_v_version_content_l7699_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_hero_list3_items_parent_id_idx" ON "_city_v_version_content_l7699_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_list1_items_order_idx" ON "_city_v_version_content_l7699_compare_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_compare_list1_items_parent_id_idx" ON "_city_v_version_content_l7699_compare_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_list2_items_order_idx" ON "_city_v_version_content_l7699_compare_list2_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_compare_list2_items_parent_id_idx" ON "_city_v_version_content_l7699_compare_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_list3_items_order_idx" ON "_city_v_version_content_l7699_compare_list3_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_compare_list3_items_parent_id_idx" ON "_city_v_version_content_l7699_compare_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_list4_items_order_idx" ON "_city_v_version_content_l7699_compare_list4_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_compare_list4_items_parent_id_idx" ON "_city_v_version_content_l7699_compare_list4_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_compare_list5_items_order_idx" ON "_city_v_version_content_l7699_compare_list5_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_compare_list5_items_parent_id_idx" ON "_city_v_version_content_l7699_compare_list5_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_financing_list1_items_order_idx" ON "_city_v_version_content_l7699_financing_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_financing_list1_item_7185deaf_idx" ON "_city_v_version_content_l7699_financing_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_dream_list1_items_order_idx" ON "_city_v_version_content_l7699_dream_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_dream_list1_items_parent_id_idx" ON "_city_v_version_content_l7699_dream_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l7699_faq_questions_items_order_idx" ON "_city_v_version_content_l7699_faq_questions_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l7699_faq_questions_items_parent_id_idx" ON "_city_v_version_content_l7699_faq_questions_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29170_hero_list1_items_order_idx" ON "_city_v_version_content_l29170_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29170_hero_list1_items_parent_id_idx" ON "_city_v_version_content_l29170_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29170_hero_list2_items_order_idx" ON "_city_v_version_content_l29170_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29170_hero_list2_items_parent_id_idx" ON "_city_v_version_content_l29170_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29170_hero_list3_items_order_idx" ON "_city_v_version_content_l29170_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29170_hero_list3_items_parent_id_idx" ON "_city_v_version_content_l29170_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29170_hero_list4_items_order_idx" ON "_city_v_version_content_l29170_hero_list4_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29170_hero_list4_items_parent_id_idx" ON "_city_v_version_content_l29170_hero_list4_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29183_hero_list1_items_order_idx" ON "_city_v_version_content_l29183_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29183_hero_list1_items_parent_id_idx" ON "_city_v_version_content_l29183_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29183_hero_list2_items_order_idx" ON "_city_v_version_content_l29183_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29183_hero_list2_items_parent_id_idx" ON "_city_v_version_content_l29183_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_version_content_l29183_hero_list3_items_order_idx" ON "_city_v_version_content_l29183_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_v_version_content_l29183_hero_list3_items_parent_id_idx" ON "_city_v_version_content_l29183_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_v_parent_idx" ON "_city_v" USING btree ("parent_id");
  CREATE INDEX "_city_v_version_version_path_idx" ON "_city_v" USING btree ("version_path");
  CREATE INDEX "_city_v_version_version_updated_at_idx" ON "_city_v" USING btree ("version_updated_at");
  CREATE INDEX "_city_v_version_version_created_at_idx" ON "_city_v" USING btree ("version_created_at");
  CREATE INDEX "_city_v_version_version__status_idx" ON "_city_v" USING btree ("version__status");
  CREATE INDEX "_city_v_created_at_idx" ON "_city_v" USING btree ("created_at");
  CREATE INDEX "_city_v_updated_at_idx" ON "_city_v" USING btree ("updated_at");
  CREATE INDEX "_city_v_latest_idx" ON "_city_v" USING btree ("latest");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_city_id_idx" ON "payload_locked_documents_rels" USING btree ("city_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "city_content_l7699_hero_list1_items" CASCADE;
  DROP TABLE "city_content_l7699_hero_list2_items" CASCADE;
  DROP TABLE "city_content_l7699_hero_list3_items" CASCADE;
  DROP TABLE "city_content_l7699_compare_list1_items" CASCADE;
  DROP TABLE "city_content_l7699_compare_list2_items" CASCADE;
  DROP TABLE "city_content_l7699_compare_list3_items" CASCADE;
  DROP TABLE "city_content_l7699_compare_list4_items" CASCADE;
  DROP TABLE "city_content_l7699_compare_list5_items" CASCADE;
  DROP TABLE "city_content_l7699_financing_list1_items" CASCADE;
  DROP TABLE "city_content_l7699_dream_list1_items" CASCADE;
  DROP TABLE "city_content_l7699_faq_questions_items" CASCADE;
  DROP TABLE "city_content_l29170_hero_list1_items" CASCADE;
  DROP TABLE "city_content_l29170_hero_list2_items" CASCADE;
  DROP TABLE "city_content_l29170_hero_list3_items" CASCADE;
  DROP TABLE "city_content_l29170_hero_list4_items" CASCADE;
  DROP TABLE "city_content_l29183_hero_list1_items" CASCADE;
  DROP TABLE "city_content_l29183_hero_list2_items" CASCADE;
  DROP TABLE "city_content_l29183_hero_list3_items" CASCADE;
  DROP TABLE "city" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_hero_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_hero_list2_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_hero_list3_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_compare_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_compare_list2_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_compare_list3_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_compare_list4_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_compare_list5_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_financing_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_dream_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l7699_faq_questions_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29170_hero_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29170_hero_list2_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29170_hero_list3_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29170_hero_list4_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29183_hero_list1_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29183_hero_list2_items" CASCADE;
  DROP TABLE "_city_v_version_content_l29183_hero_list3_items" CASCADE;
  DROP TABLE "_city_v" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_city_layout";
  DROP TYPE "public"."tag_7699_hero_title";
  DROP TYPE "public"."tag_7699_trusted_heading1";
  DROP TYPE "public"."tag_7699_trusted_heading2";
  DROP TYPE "public"."tag_7699_stats_heading1";
  DROP TYPE "public"."tag_7699_models_heading1";
  DROP TYPE "public"."tag_7699_models_heading2";
  DROP TYPE "public"."tag_7699_reasons_heading1";
  DROP TYPE "public"."tag_7699_reasons_heading2";
  DROP TYPE "public"."tag_7699_reasons_heading3";
  DROP TYPE "public"."tag_7699_reasons_heading4";
  DROP TYPE "public"."tag_7699_reasons_heading5";
  DROP TYPE "public"."tag_7699_reasons_heading6";
  DROP TYPE "public"."tag_7699_reasons_heading7";
  DROP TYPE "public"."tag_7699_reasons_heading8";
  DROP TYPE "public"."tag_7699_reasons_heading9";
  DROP TYPE "public"."tag_7699_types_heading1";
  DROP TYPE "public"."tag_7699_walkthrough_heading1";
  DROP TYPE "public"."tag_7699_regulations_heading1";
  DROP TYPE "public"."tag_7699_projects_heading1";
  DROP TYPE "public"."tag_7699_process_heading1";
  DROP TYPE "public"."tag_7699_process_heading2";
  DROP TYPE "public"."tag_7699_process_heading3";
  DROP TYPE "public"."tag_7699_process_heading4";
  DROP TYPE "public"."tag_7699_process_heading5";
  DROP TYPE "public"."tag_7699_process_heading6";
  DROP TYPE "public"."tag_7699_process_heading7";
  DROP TYPE "public"."tag_7699_compare_heading1";
  DROP TYPE "public"."tag_7699_compare_heading2";
  DROP TYPE "public"."tag_7699_compare_heading3";
  DROP TYPE "public"."tag_7699_compare_heading4";
  DROP TYPE "public"."tag_7699_compare_heading5";
  DROP TYPE "public"."tag_7699_compare_heading6";
  DROP TYPE "public"."tag_7699_compare_heading7";
  DROP TYPE "public"."tag_7699_compare_heading8";
  DROP TYPE "public"."tag_7699_compare_heading9";
  DROP TYPE "public"."tag_7699_compare_heading10";
  DROP TYPE "public"."tag_7699_financing_heading1";
  DROP TYPE "public"."tag_7699_dream_heading1";
  DROP TYPE "public"."tag_7699_dream_heading2";
  DROP TYPE "public"."tag_7699_faq_heading1";
  DROP TYPE "public"."tag_29170_hero_title";
  DROP TYPE "public"."tag_29170_trusted_heading1";
  DROP TYPE "public"."tag_29170_regulations_heading1";
  DROP TYPE "public"."tag_29170_types_heading1";
  DROP TYPE "public"."tag_29170_types_heading2";
  DROP TYPE "public"."tag_29170_types_heading3";
  DROP TYPE "public"."tag_29170_types_heading4";
  DROP TYPE "public"."tag_29170_cost_heading1";
  DROP TYPE "public"."tag_29170_process_heading1";
  DROP TYPE "public"."tag_29170_reasons_heading1";
  DROP TYPE "public"."tag_29170_reasons_heading2";
  DROP TYPE "public"."tag_29170_reasons_heading3";
  DROP TYPE "public"."tag_29170_reasons_heading4";
  DROP TYPE "public"."tag_29170_reasons_heading5";
  DROP TYPE "public"."tag_29170_estimate_heading1";
  DROP TYPE "public"."tag_29183_hero_heading1";
  DROP TYPE "public"."tag_29183_hero_heading2";
  DROP TYPE "public"."tag_29183_coverage_heading1";
  DROP TYPE "public"."tag_29183_coverage_heading2";
  DROP TYPE "public"."tag_29183_coverage_heading3";
  DROP TYPE "public"."tag_29183_directory_heading1";
  DROP TYPE "public"."tag_29183_why_heading1";
  DROP TYPE "public"."tag_29183_why_heading2";
  DROP TYPE "public"."tag_29183_why_heading3";
  DROP TYPE "public"."tag_29183_why_heading4";
  DROP TYPE "public"."tag_29183_why_heading5";
  DROP TYPE "public"."tag_29183_oneTeam_heading1";
  DROP TYPE "public"."tag_29183_oneTeam_heading2";
  DROP TYPE "public"."tag_29183_estimate_heading1";
  DROP TYPE "public"."enum_city_status";
  DROP TYPE "public"."enum__city_v_version_layout";
  DROP TYPE "public"."enum__city_v_version_status";
  DROP TYPE "public"."enum_users_role";`)
}

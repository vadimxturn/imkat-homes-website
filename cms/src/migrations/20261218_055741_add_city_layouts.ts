import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_city_layouts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__city_layouts_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "city_layouts_l7699_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_compare_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_compare_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_compare_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_compare_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_compare_list5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_financing_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_dream_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l7699_faq_questions_items" (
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
  
  CREATE TABLE "city_layouts_l29170_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29170_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29170_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29170_hero_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29183_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29183_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts_l29183_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"html" varchar
  );
  
  CREATE TABLE "city_layouts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"shas" jsonb,
  	"sources" jsonb,
  	"l7699_hero_text1" varchar,
  	"l7699_hero_title_html" varchar,
  	"l7699_hero_title_tag" "tag_7699_hero_title",
  	"l7699_hero_text2" varchar,
  	"l7699_hero_text3" varchar,
  	"l7699_hero_button1_label" varchar,
  	"l7699_hero_button1_href" varchar,
  	"l7699_hero_photo1_media_id" integer,
  	"l7699_hero_photo1_src" varchar,
  	"l7699_hero_photo1_alt" varchar,
  	"l7699_hero_button2_label" varchar,
  	"l7699_hero_button2_href" varchar,
  	"l7699_trusted_heading1_html" varchar,
  	"l7699_trusted_heading1_tag" "tag_7699_trusted_heading1",
  	"l7699_trusted_heading2_html" varchar,
  	"l7699_trusted_heading2_tag" "tag_7699_trusted_heading2",
  	"l7699_trusted_text1" varchar,
  	"l7699_trusted_box1_title" varchar,
  	"l7699_trusted_box1_description" varchar,
  	"l7699_trusted_box2_title" varchar,
  	"l7699_trusted_box2_description" varchar,
  	"l7699_trusted_box3_title" varchar,
  	"l7699_trusted_box3_description" varchar,
  	"l7699_stats_heading1_html" varchar,
  	"l7699_stats_heading1_tag" "tag_7699_stats_heading1",
  	"l7699_stats_photo1_media_id" integer,
  	"l7699_stats_photo1_src" varchar,
  	"l7699_stats_photo1_alt" varchar,
  	"l7699_stats_photo2_media_id" integer,
  	"l7699_stats_photo2_src" varchar,
  	"l7699_stats_photo2_alt" varchar,
  	"l7699_stats_photo3_media_id" integer,
  	"l7699_stats_photo3_src" varchar,
  	"l7699_stats_photo3_alt" varchar,
  	"l7699_stats_photo4_media_id" integer,
  	"l7699_stats_photo4_src" varchar,
  	"l7699_stats_photo4_alt" varchar,
  	"l7699_stats_counter1_title" varchar,
  	"l7699_stats_counter1_prefix" varchar,
  	"l7699_stats_counter1_from" varchar,
  	"l7699_stats_counter1_to" varchar,
  	"l7699_stats_counter1_duration" varchar,
  	"l7699_stats_counter1_delimiter" varchar,
  	"l7699_stats_counter1_shown" varchar,
  	"l7699_stats_counter1_suffix" varchar,
  	"l7699_stats_counter2_title" varchar,
  	"l7699_stats_counter2_prefix" varchar,
  	"l7699_stats_counter2_from" varchar,
  	"l7699_stats_counter2_to" varchar,
  	"l7699_stats_counter2_duration" varchar,
  	"l7699_stats_counter2_delimiter" varchar,
  	"l7699_stats_counter2_shown" varchar,
  	"l7699_stats_counter2_suffix" varchar,
  	"l7699_models_heading1_html" varchar,
  	"l7699_models_heading1_tag" "tag_7699_models_heading1",
  	"l7699_models_heading2_html" varchar,
  	"l7699_models_heading2_tag" "tag_7699_models_heading2",
  	"l7699_models_text1" varchar,
  	"l7699_models_models" jsonb,
  	"l7699_calculator_calculator" jsonb,
  	"l7699_slideshow_html1" varchar,
  	"l7699_reasons_text1" varchar,
  	"l7699_reasons_heading1_html" varchar,
  	"l7699_reasons_heading1_tag" "tag_7699_reasons_heading1",
  	"l7699_reasons_text2" varchar,
  	"l7699_reasons_heading2_html" varchar,
  	"l7699_reasons_heading2_tag" "tag_7699_reasons_heading2",
  	"l7699_reasons_text3" varchar,
  	"l7699_reasons_heading3_html" varchar,
  	"l7699_reasons_heading3_tag" "tag_7699_reasons_heading3",
  	"l7699_reasons_text4" varchar,
  	"l7699_reasons_photo1_media_id" integer,
  	"l7699_reasons_photo1_src" varchar,
  	"l7699_reasons_photo1_alt" varchar,
  	"l7699_reasons_photo2_media_id" integer,
  	"l7699_reasons_photo2_src" varchar,
  	"l7699_reasons_photo2_alt" varchar,
  	"l7699_reasons_heading4_html" varchar,
  	"l7699_reasons_heading4_tag" "tag_7699_reasons_heading4",
  	"l7699_reasons_text5" varchar,
  	"l7699_reasons_heading5_html" varchar,
  	"l7699_reasons_heading5_tag" "tag_7699_reasons_heading5",
  	"l7699_reasons_text6" varchar,
  	"l7699_reasons_heading6_html" varchar,
  	"l7699_reasons_heading6_tag" "tag_7699_reasons_heading6",
  	"l7699_reasons_text7" varchar,
  	"l7699_reasons_heading7_html" varchar,
  	"l7699_reasons_heading7_tag" "tag_7699_reasons_heading7",
  	"l7699_reasons_text8" varchar,
  	"l7699_reasons_heading8_html" varchar,
  	"l7699_reasons_heading8_tag" "tag_7699_reasons_heading8",
  	"l7699_reasons_text9" varchar,
  	"l7699_reasons_heading9_html" varchar,
  	"l7699_reasons_heading9_tag" "tag_7699_reasons_heading9",
  	"l7699_reasons_text10" varchar,
  	"l7699_types_text1" varchar,
  	"l7699_types_heading1_html" varchar,
  	"l7699_types_heading1_tag" "tag_7699_types_heading1",
  	"l7699_types_text2" varchar,
  	"l7699_types_photo1_media_id" integer,
  	"l7699_types_photo1_src" varchar,
  	"l7699_types_photo1_alt" varchar,
  	"l7699_types_box1_title" varchar,
  	"l7699_types_box1_description" varchar,
  	"l7699_types_box2_title" varchar,
  	"l7699_types_box2_description" varchar,
  	"l7699_types_box3_title" varchar,
  	"l7699_types_box3_description" varchar,
  	"l7699_walkthrough_text1" varchar,
  	"l7699_walkthrough_heading1_html" varchar,
  	"l7699_walkthrough_heading1_tag" "tag_7699_walkthrough_heading1",
  	"l7699_walkthrough_text2" varchar,
  	"l7699_walkthrough_button1_label" varchar,
  	"l7699_walkthrough_button1_href" varchar,
  	"l7699_regulations_text1" varchar,
  	"l7699_regulations_heading1_html" varchar,
  	"l7699_regulations_heading1_tag" "tag_7699_regulations_heading1",
  	"l7699_regulations_text2" varchar,
  	"l7699_regulations_box1_title" varchar,
  	"l7699_regulations_box1_description" varchar,
  	"l7699_regulations_box2_title" varchar,
  	"l7699_regulations_box2_description" varchar,
  	"l7699_regulations_box3_title" varchar,
  	"l7699_regulations_box3_description" varchar,
  	"l7699_regulations_box4_title" varchar,
  	"l7699_regulations_box4_description" varchar,
  	"l7699_regulations_box5_title" varchar,
  	"l7699_regulations_box5_description" varchar,
  	"l7699_regulations_box6_title" varchar,
  	"l7699_regulations_box6_description" varchar,
  	"l7699_projects_text1" varchar,
  	"l7699_projects_heading1_html" varchar,
  	"l7699_projects_heading1_tag" "tag_7699_projects_heading1",
  	"l7699_projects_text2" varchar,
  	"l7699_projects_projects" jsonb,
  	"l7699_process_text1" varchar,
  	"l7699_process_heading1_html" varchar,
  	"l7699_process_heading1_tag" "tag_7699_process_heading1",
  	"l7699_process_text2" varchar,
  	"l7699_process_photo1_media_id" integer,
  	"l7699_process_photo1_src" varchar,
  	"l7699_process_photo1_alt" varchar,
  	"l7699_process_heading2_html" varchar,
  	"l7699_process_heading2_tag" "tag_7699_process_heading2",
  	"l7699_process_text3" varchar,
  	"l7699_process_photo2_media_id" integer,
  	"l7699_process_photo2_src" varchar,
  	"l7699_process_photo2_alt" varchar,
  	"l7699_process_heading3_html" varchar,
  	"l7699_process_heading3_tag" "tag_7699_process_heading3",
  	"l7699_process_text4" varchar,
  	"l7699_process_photo3_media_id" integer,
  	"l7699_process_photo3_src" varchar,
  	"l7699_process_photo3_alt" varchar,
  	"l7699_process_heading4_html" varchar,
  	"l7699_process_heading4_tag" "tag_7699_process_heading4",
  	"l7699_process_text5" varchar,
  	"l7699_process_photo4_media_id" integer,
  	"l7699_process_photo4_src" varchar,
  	"l7699_process_photo4_alt" varchar,
  	"l7699_process_heading5_html" varchar,
  	"l7699_process_heading5_tag" "tag_7699_process_heading5",
  	"l7699_process_text6" varchar,
  	"l7699_process_heading6_html" varchar,
  	"l7699_process_heading6_tag" "tag_7699_process_heading6",
  	"l7699_process_heading7_html" varchar,
  	"l7699_process_heading7_tag" "tag_7699_process_heading7",
  	"l7699_compare_text1" varchar,
  	"l7699_compare_heading1_html" varchar,
  	"l7699_compare_heading1_tag" "tag_7699_compare_heading1",
  	"l7699_compare_text2" varchar,
  	"l7699_compare_heading2_html" varchar,
  	"l7699_compare_heading2_tag" "tag_7699_compare_heading2",
  	"l7699_compare_heading3_html" varchar,
  	"l7699_compare_heading3_tag" "tag_7699_compare_heading3",
  	"l7699_compare_heading4_html" varchar,
  	"l7699_compare_heading4_tag" "tag_7699_compare_heading4",
  	"l7699_compare_heading5_html" varchar,
  	"l7699_compare_heading5_tag" "tag_7699_compare_heading5",
  	"l7699_compare_heading6_html" varchar,
  	"l7699_compare_heading6_tag" "tag_7699_compare_heading6",
  	"l7699_compare_heading7_html" varchar,
  	"l7699_compare_heading7_tag" "tag_7699_compare_heading7",
  	"l7699_compare_heading8_html" varchar,
  	"l7699_compare_heading8_tag" "tag_7699_compare_heading8",
  	"l7699_compare_icon1" jsonb,
  	"l7699_compare_heading9_html" varchar,
  	"l7699_compare_heading9_tag" "tag_7699_compare_heading9",
  	"l7699_compare_icon2" jsonb,
  	"l7699_compare_photo1_media_id" integer,
  	"l7699_compare_photo1_src" varchar,
  	"l7699_compare_photo1_alt" varchar,
  	"l7699_compare_heading10_html" varchar,
  	"l7699_compare_heading10_tag" "tag_7699_compare_heading10",
  	"l7699_compare_button1_label" varchar,
  	"l7699_compare_button1_href" varchar,
  	"l7699_compare_photo2_media_id" integer,
  	"l7699_compare_photo2_src" varchar,
  	"l7699_compare_photo2_alt" varchar,
  	"l7699_compare_text3" varchar,
  	"l7699_marquee_html1" varchar,
  	"l7699_financing_text1" varchar,
  	"l7699_financing_heading1_html" varchar,
  	"l7699_financing_heading1_tag" "tag_7699_financing_heading1",
  	"l7699_financing_text2" varchar,
  	"l7699_financing_button1_label" varchar,
  	"l7699_financing_button1_href" varchar,
  	"l7699_reviews_html1" varchar,
  	"l7699_dream_photo1_media_id" integer,
  	"l7699_dream_photo1_src" varchar,
  	"l7699_dream_photo1_alt" varchar,
  	"l7699_dream_heading1_html" varchar,
  	"l7699_dream_heading1_tag" "tag_7699_dream_heading1",
  	"l7699_dream_text1" varchar,
  	"l7699_dream_button1_label" varchar,
  	"l7699_dream_button1_href" varchar,
  	"l7699_dream_heading2_html" varchar,
  	"l7699_dream_heading2_tag" "tag_7699_dream_heading2",
  	"l7699_faq_heading1_html" varchar,
  	"l7699_faq_heading1_tag" "tag_7699_faq_heading1",
  	"l7699_faq_text1" varchar,
  	"l7699_faq_text2" varchar,
  	"l7699_faq_button1_label" varchar,
  	"l7699_faq_button1_href" varchar,
  	"l29170_hero_text1" varchar,
  	"l29170_hero_title_html" varchar,
  	"l29170_hero_title_tag" "tag_29170_hero_title",
  	"l29170_hero_text2" varchar,
  	"l29170_hero_button1_label" varchar,
  	"l29170_hero_button1_href" varchar,
  	"l29170_hero_photo1_media_id" integer,
  	"l29170_hero_photo1_src" varchar,
  	"l29170_hero_photo1_alt" varchar,
  	"l29170_hero_button2_label" varchar,
  	"l29170_hero_button2_href" varchar,
  	"l29170_trusted_heading1_html" varchar,
  	"l29170_trusted_heading1_tag" "tag_29170_trusted_heading1",
  	"l29170_trusted_text1" varchar,
  	"l29170_trusted_photo1_media_id" integer,
  	"l29170_trusted_photo1_src" varchar,
  	"l29170_trusted_photo1_alt" varchar,
  	"l29170_trusted_photo2_media_id" integer,
  	"l29170_trusted_photo2_src" varchar,
  	"l29170_trusted_photo2_alt" varchar,
  	"l29170_trusted_photo3_media_id" integer,
  	"l29170_trusted_photo3_src" varchar,
  	"l29170_trusted_photo3_alt" varchar,
  	"l29170_trusted_photo4_media_id" integer,
  	"l29170_trusted_photo4_src" varchar,
  	"l29170_trusted_photo4_alt" varchar,
  	"l29170_trusted_counter1_title" varchar,
  	"l29170_trusted_counter1_prefix" varchar,
  	"l29170_trusted_counter1_from" varchar,
  	"l29170_trusted_counter1_to" varchar,
  	"l29170_trusted_counter1_duration" varchar,
  	"l29170_trusted_counter1_delimiter" varchar,
  	"l29170_trusted_counter1_shown" varchar,
  	"l29170_trusted_counter1_suffix" varchar,
  	"l29170_trusted_counter2_title" varchar,
  	"l29170_trusted_counter2_prefix" varchar,
  	"l29170_trusted_counter2_from" varchar,
  	"l29170_trusted_counter2_to" varchar,
  	"l29170_trusted_counter2_duration" varchar,
  	"l29170_trusted_counter2_delimiter" varchar,
  	"l29170_trusted_counter2_shown" varchar,
  	"l29170_trusted_counter2_suffix" varchar,
  	"l29170_regulations_photo1_media_id" integer,
  	"l29170_regulations_photo1_src" varchar,
  	"l29170_regulations_photo1_alt" varchar,
  	"l29170_regulations_heading1_html" varchar,
  	"l29170_regulations_heading1_tag" "tag_29170_regulations_heading1",
  	"l29170_regulations_text1" varchar,
  	"l29170_types_text1" varchar,
  	"l29170_types_heading1_html" varchar,
  	"l29170_types_heading1_tag" "tag_29170_types_heading1",
  	"l29170_types_text2" varchar,
  	"l29170_types_heading2_html" varchar,
  	"l29170_types_heading2_tag" "tag_29170_types_heading2",
  	"l29170_types_text3" varchar,
  	"l29170_types_heading3_html" varchar,
  	"l29170_types_heading3_tag" "tag_29170_types_heading3",
  	"l29170_types_text4" varchar,
  	"l29170_types_heading4_html" varchar,
  	"l29170_types_heading4_tag" "tag_29170_types_heading4",
  	"l29170_types_text5" varchar,
  	"l29170_cost_heading1_html" varchar,
  	"l29170_cost_heading1_tag" "tag_29170_cost_heading1",
  	"l29170_cost_text1" varchar,
  	"l29170_cost_button1_label" varchar,
  	"l29170_cost_button1_href" varchar,
  	"l29170_projects_projects" jsonb,
  	"l29170_process_text1" varchar,
  	"l29170_process_heading1_html" varchar,
  	"l29170_process_heading1_tag" "tag_29170_process_heading1",
  	"l29170_process_text2" varchar,
  	"l29170_process_photo1_media_id" integer,
  	"l29170_process_photo1_src" varchar,
  	"l29170_process_photo1_alt" varchar,
  	"l29170_reasons_text1" varchar,
  	"l29170_reasons_heading1_html" varchar,
  	"l29170_reasons_heading1_tag" "tag_29170_reasons_heading1",
  	"l29170_reasons_photo1_media_id" integer,
  	"l29170_reasons_photo1_src" varchar,
  	"l29170_reasons_photo1_alt" varchar,
  	"l29170_reasons_photo2_media_id" integer,
  	"l29170_reasons_photo2_src" varchar,
  	"l29170_reasons_photo2_alt" varchar,
  	"l29170_reasons_photo3_media_id" integer,
  	"l29170_reasons_photo3_src" varchar,
  	"l29170_reasons_photo3_alt" varchar,
  	"l29170_reasons_text2" varchar,
  	"l29170_reasons_photo4_media_id" integer,
  	"l29170_reasons_photo4_src" varchar,
  	"l29170_reasons_photo4_alt" varchar,
  	"l29170_reasons_heading2_html" varchar,
  	"l29170_reasons_heading2_tag" "tag_29170_reasons_heading2",
  	"l29170_reasons_text3" varchar,
  	"l29170_reasons_photo5_media_id" integer,
  	"l29170_reasons_photo5_src" varchar,
  	"l29170_reasons_photo5_alt" varchar,
  	"l29170_reasons_heading3_html" varchar,
  	"l29170_reasons_heading3_tag" "tag_29170_reasons_heading3",
  	"l29170_reasons_text4" varchar,
  	"l29170_reasons_photo6_media_id" integer,
  	"l29170_reasons_photo6_src" varchar,
  	"l29170_reasons_photo6_alt" varchar,
  	"l29170_reasons_heading4_html" varchar,
  	"l29170_reasons_heading4_tag" "tag_29170_reasons_heading4",
  	"l29170_reasons_text5" varchar,
  	"l29170_reasons_photo7_media_id" integer,
  	"l29170_reasons_photo7_src" varchar,
  	"l29170_reasons_photo7_alt" varchar,
  	"l29170_reasons_heading5_html" varchar,
  	"l29170_reasons_heading5_tag" "tag_29170_reasons_heading5",
  	"l29170_reasons_text6" varchar,
  	"l29170_estimate_text1" varchar,
  	"l29170_estimate_heading1_html" varchar,
  	"l29170_estimate_heading1_tag" "tag_29170_estimate_heading1",
  	"l29170_estimate_text2" varchar,
  	"l29170_estimate_button1_label" varchar,
  	"l29170_estimate_button1_href" varchar,
  	"l29183_hero_text1" varchar,
  	"l29183_hero_heading1_html" varchar,
  	"l29183_hero_heading1_tag" "tag_29183_hero_heading1",
  	"l29183_hero_text2" varchar,
  	"l29183_hero_text3" varchar,
  	"l29183_hero_button1_label" varchar,
  	"l29183_hero_button1_href" varchar,
  	"l29183_hero_photo1_media_id" integer,
  	"l29183_hero_photo1_src" varchar,
  	"l29183_hero_photo1_alt" varchar,
  	"l29183_hero_heading2_html" varchar,
  	"l29183_hero_heading2_tag" "tag_29183_hero_heading2",
  	"l29183_coverage_text1" varchar,
  	"l29183_coverage_heading1_html" varchar,
  	"l29183_coverage_heading1_tag" "tag_29183_coverage_heading1",
  	"l29183_coverage_text2" varchar,
  	"l29183_coverage_heading2_html" varchar,
  	"l29183_coverage_heading2_tag" "tag_29183_coverage_heading2",
  	"l29183_coverage_text3" varchar,
  	"l29183_coverage_heading3_html" varchar,
  	"l29183_coverage_heading3_tag" "tag_29183_coverage_heading3",
  	"l29183_coverage_text4" varchar,
  	"l29183_directory_text1" varchar,
  	"l29183_directory_heading1_html" varchar,
  	"l29183_directory_heading1_tag" "tag_29183_directory_heading1",
  	"l29183_directory_text2" varchar,
  	"l29183_directory_cities" jsonb,
  	"l29183_why_text1" varchar,
  	"l29183_why_heading1_html" varchar,
  	"l29183_why_heading1_tag" "tag_29183_why_heading1",
  	"l29183_why_text2" varchar,
  	"l29183_why_photo1_media_id" integer,
  	"l29183_why_photo1_src" varchar,
  	"l29183_why_photo1_alt" varchar,
  	"l29183_why_heading2_html" varchar,
  	"l29183_why_heading2_tag" "tag_29183_why_heading2",
  	"l29183_why_text3" varchar,
  	"l29183_why_photo2_media_id" integer,
  	"l29183_why_photo2_src" varchar,
  	"l29183_why_photo2_alt" varchar,
  	"l29183_why_heading3_html" varchar,
  	"l29183_why_heading3_tag" "tag_29183_why_heading3",
  	"l29183_why_text4" varchar,
  	"l29183_why_photo3_media_id" integer,
  	"l29183_why_photo3_src" varchar,
  	"l29183_why_photo3_alt" varchar,
  	"l29183_why_heading4_html" varchar,
  	"l29183_why_heading4_tag" "tag_29183_why_heading4",
  	"l29183_why_text5" varchar,
  	"l29183_why_photo4_media_id" integer,
  	"l29183_why_photo4_src" varchar,
  	"l29183_why_photo4_alt" varchar,
  	"l29183_why_heading5_html" varchar,
  	"l29183_why_heading5_tag" "tag_29183_why_heading5",
  	"l29183_why_text6" varchar,
  	"l29183_one_team_photo1_media_id" integer,
  	"l29183_one_team_photo1_src" varchar,
  	"l29183_one_team_photo1_alt" varchar,
  	"l29183_one_team_photo2_media_id" integer,
  	"l29183_one_team_photo2_src" varchar,
  	"l29183_one_team_photo2_alt" varchar,
  	"l29183_one_team_heading1_html" varchar,
  	"l29183_one_team_heading1_tag" "tag_29183_oneTeam_heading1",
  	"l29183_one_team_text1" varchar,
  	"l29183_one_team_photo3_media_id" integer,
  	"l29183_one_team_photo3_src" varchar,
  	"l29183_one_team_photo3_alt" varchar,
  	"l29183_one_team_photo4_media_id" integer,
  	"l29183_one_team_photo4_src" varchar,
  	"l29183_one_team_photo4_alt" varchar,
  	"l29183_one_team_heading2_html" varchar,
  	"l29183_one_team_heading2_tag" "tag_29183_oneTeam_heading2",
  	"l29183_one_team_text2" varchar,
  	"l29183_estimate_text1" varchar,
  	"l29183_estimate_heading1_html" varchar,
  	"l29183_estimate_heading1_tag" "tag_29183_estimate_heading1",
  	"l29183_estimate_text2" varchar,
  	"l29183_estimate_button1_label" varchar,
  	"l29183_estimate_button1_href" varchar,
  	"_status" "enum_city_layouts_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_compare_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_compare_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_compare_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_compare_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_compare_list5_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_financing_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_dream_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l7699_faq_questions_items" (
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
  
  CREATE TABLE "_city_layouts_v_version_l29170_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29170_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29170_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29170_hero_list4_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29183_hero_list1_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29183_hero_list2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v_version_l29183_hero_list3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"html" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_city_layouts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_shas" jsonb,
  	"version_sources" jsonb,
  	"version_l7699_hero_text1" varchar,
  	"version_l7699_hero_title_html" varchar,
  	"version_l7699_hero_title_tag" "tag_7699_hero_title",
  	"version_l7699_hero_text2" varchar,
  	"version_l7699_hero_text3" varchar,
  	"version_l7699_hero_button1_label" varchar,
  	"version_l7699_hero_button1_href" varchar,
  	"version_l7699_hero_photo1_media_id" integer,
  	"version_l7699_hero_photo1_src" varchar,
  	"version_l7699_hero_photo1_alt" varchar,
  	"version_l7699_hero_button2_label" varchar,
  	"version_l7699_hero_button2_href" varchar,
  	"version_l7699_trusted_heading1_html" varchar,
  	"version_l7699_trusted_heading1_tag" "tag_7699_trusted_heading1",
  	"version_l7699_trusted_heading2_html" varchar,
  	"version_l7699_trusted_heading2_tag" "tag_7699_trusted_heading2",
  	"version_l7699_trusted_text1" varchar,
  	"version_l7699_trusted_box1_title" varchar,
  	"version_l7699_trusted_box1_description" varchar,
  	"version_l7699_trusted_box2_title" varchar,
  	"version_l7699_trusted_box2_description" varchar,
  	"version_l7699_trusted_box3_title" varchar,
  	"version_l7699_trusted_box3_description" varchar,
  	"version_l7699_stats_heading1_html" varchar,
  	"version_l7699_stats_heading1_tag" "tag_7699_stats_heading1",
  	"version_l7699_stats_photo1_media_id" integer,
  	"version_l7699_stats_photo1_src" varchar,
  	"version_l7699_stats_photo1_alt" varchar,
  	"version_l7699_stats_photo2_media_id" integer,
  	"version_l7699_stats_photo2_src" varchar,
  	"version_l7699_stats_photo2_alt" varchar,
  	"version_l7699_stats_photo3_media_id" integer,
  	"version_l7699_stats_photo3_src" varchar,
  	"version_l7699_stats_photo3_alt" varchar,
  	"version_l7699_stats_photo4_media_id" integer,
  	"version_l7699_stats_photo4_src" varchar,
  	"version_l7699_stats_photo4_alt" varchar,
  	"version_l7699_stats_counter1_title" varchar,
  	"version_l7699_stats_counter1_prefix" varchar,
  	"version_l7699_stats_counter1_from" varchar,
  	"version_l7699_stats_counter1_to" varchar,
  	"version_l7699_stats_counter1_duration" varchar,
  	"version_l7699_stats_counter1_delimiter" varchar,
  	"version_l7699_stats_counter1_shown" varchar,
  	"version_l7699_stats_counter1_suffix" varchar,
  	"version_l7699_stats_counter2_title" varchar,
  	"version_l7699_stats_counter2_prefix" varchar,
  	"version_l7699_stats_counter2_from" varchar,
  	"version_l7699_stats_counter2_to" varchar,
  	"version_l7699_stats_counter2_duration" varchar,
  	"version_l7699_stats_counter2_delimiter" varchar,
  	"version_l7699_stats_counter2_shown" varchar,
  	"version_l7699_stats_counter2_suffix" varchar,
  	"version_l7699_models_heading1_html" varchar,
  	"version_l7699_models_heading1_tag" "tag_7699_models_heading1",
  	"version_l7699_models_heading2_html" varchar,
  	"version_l7699_models_heading2_tag" "tag_7699_models_heading2",
  	"version_l7699_models_text1" varchar,
  	"version_l7699_models_models" jsonb,
  	"version_l7699_calculator_calculator" jsonb,
  	"version_l7699_slideshow_html1" varchar,
  	"version_l7699_reasons_text1" varchar,
  	"version_l7699_reasons_heading1_html" varchar,
  	"version_l7699_reasons_heading1_tag" "tag_7699_reasons_heading1",
  	"version_l7699_reasons_text2" varchar,
  	"version_l7699_reasons_heading2_html" varchar,
  	"version_l7699_reasons_heading2_tag" "tag_7699_reasons_heading2",
  	"version_l7699_reasons_text3" varchar,
  	"version_l7699_reasons_heading3_html" varchar,
  	"version_l7699_reasons_heading3_tag" "tag_7699_reasons_heading3",
  	"version_l7699_reasons_text4" varchar,
  	"version_l7699_reasons_photo1_media_id" integer,
  	"version_l7699_reasons_photo1_src" varchar,
  	"version_l7699_reasons_photo1_alt" varchar,
  	"version_l7699_reasons_photo2_media_id" integer,
  	"version_l7699_reasons_photo2_src" varchar,
  	"version_l7699_reasons_photo2_alt" varchar,
  	"version_l7699_reasons_heading4_html" varchar,
  	"version_l7699_reasons_heading4_tag" "tag_7699_reasons_heading4",
  	"version_l7699_reasons_text5" varchar,
  	"version_l7699_reasons_heading5_html" varchar,
  	"version_l7699_reasons_heading5_tag" "tag_7699_reasons_heading5",
  	"version_l7699_reasons_text6" varchar,
  	"version_l7699_reasons_heading6_html" varchar,
  	"version_l7699_reasons_heading6_tag" "tag_7699_reasons_heading6",
  	"version_l7699_reasons_text7" varchar,
  	"version_l7699_reasons_heading7_html" varchar,
  	"version_l7699_reasons_heading7_tag" "tag_7699_reasons_heading7",
  	"version_l7699_reasons_text8" varchar,
  	"version_l7699_reasons_heading8_html" varchar,
  	"version_l7699_reasons_heading8_tag" "tag_7699_reasons_heading8",
  	"version_l7699_reasons_text9" varchar,
  	"version_l7699_reasons_heading9_html" varchar,
  	"version_l7699_reasons_heading9_tag" "tag_7699_reasons_heading9",
  	"version_l7699_reasons_text10" varchar,
  	"version_l7699_types_text1" varchar,
  	"version_l7699_types_heading1_html" varchar,
  	"version_l7699_types_heading1_tag" "tag_7699_types_heading1",
  	"version_l7699_types_text2" varchar,
  	"version_l7699_types_photo1_media_id" integer,
  	"version_l7699_types_photo1_src" varchar,
  	"version_l7699_types_photo1_alt" varchar,
  	"version_l7699_types_box1_title" varchar,
  	"version_l7699_types_box1_description" varchar,
  	"version_l7699_types_box2_title" varchar,
  	"version_l7699_types_box2_description" varchar,
  	"version_l7699_types_box3_title" varchar,
  	"version_l7699_types_box3_description" varchar,
  	"version_l7699_walkthrough_text1" varchar,
  	"version_l7699_walkthrough_heading1_html" varchar,
  	"version_l7699_walkthrough_heading1_tag" "tag_7699_walkthrough_heading1",
  	"version_l7699_walkthrough_text2" varchar,
  	"version_l7699_walkthrough_button1_label" varchar,
  	"version_l7699_walkthrough_button1_href" varchar,
  	"version_l7699_regulations_text1" varchar,
  	"version_l7699_regulations_heading1_html" varchar,
  	"version_l7699_regulations_heading1_tag" "tag_7699_regulations_heading1",
  	"version_l7699_regulations_text2" varchar,
  	"version_l7699_regulations_box1_title" varchar,
  	"version_l7699_regulations_box1_description" varchar,
  	"version_l7699_regulations_box2_title" varchar,
  	"version_l7699_regulations_box2_description" varchar,
  	"version_l7699_regulations_box3_title" varchar,
  	"version_l7699_regulations_box3_description" varchar,
  	"version_l7699_regulations_box4_title" varchar,
  	"version_l7699_regulations_box4_description" varchar,
  	"version_l7699_regulations_box5_title" varchar,
  	"version_l7699_regulations_box5_description" varchar,
  	"version_l7699_regulations_box6_title" varchar,
  	"version_l7699_regulations_box6_description" varchar,
  	"version_l7699_projects_text1" varchar,
  	"version_l7699_projects_heading1_html" varchar,
  	"version_l7699_projects_heading1_tag" "tag_7699_projects_heading1",
  	"version_l7699_projects_text2" varchar,
  	"version_l7699_projects_projects" jsonb,
  	"version_l7699_process_text1" varchar,
  	"version_l7699_process_heading1_html" varchar,
  	"version_l7699_process_heading1_tag" "tag_7699_process_heading1",
  	"version_l7699_process_text2" varchar,
  	"version_l7699_process_photo1_media_id" integer,
  	"version_l7699_process_photo1_src" varchar,
  	"version_l7699_process_photo1_alt" varchar,
  	"version_l7699_process_heading2_html" varchar,
  	"version_l7699_process_heading2_tag" "tag_7699_process_heading2",
  	"version_l7699_process_text3" varchar,
  	"version_l7699_process_photo2_media_id" integer,
  	"version_l7699_process_photo2_src" varchar,
  	"version_l7699_process_photo2_alt" varchar,
  	"version_l7699_process_heading3_html" varchar,
  	"version_l7699_process_heading3_tag" "tag_7699_process_heading3",
  	"version_l7699_process_text4" varchar,
  	"version_l7699_process_photo3_media_id" integer,
  	"version_l7699_process_photo3_src" varchar,
  	"version_l7699_process_photo3_alt" varchar,
  	"version_l7699_process_heading4_html" varchar,
  	"version_l7699_process_heading4_tag" "tag_7699_process_heading4",
  	"version_l7699_process_text5" varchar,
  	"version_l7699_process_photo4_media_id" integer,
  	"version_l7699_process_photo4_src" varchar,
  	"version_l7699_process_photo4_alt" varchar,
  	"version_l7699_process_heading5_html" varchar,
  	"version_l7699_process_heading5_tag" "tag_7699_process_heading5",
  	"version_l7699_process_text6" varchar,
  	"version_l7699_process_heading6_html" varchar,
  	"version_l7699_process_heading6_tag" "tag_7699_process_heading6",
  	"version_l7699_process_heading7_html" varchar,
  	"version_l7699_process_heading7_tag" "tag_7699_process_heading7",
  	"version_l7699_compare_text1" varchar,
  	"version_l7699_compare_heading1_html" varchar,
  	"version_l7699_compare_heading1_tag" "tag_7699_compare_heading1",
  	"version_l7699_compare_text2" varchar,
  	"version_l7699_compare_heading2_html" varchar,
  	"version_l7699_compare_heading2_tag" "tag_7699_compare_heading2",
  	"version_l7699_compare_heading3_html" varchar,
  	"version_l7699_compare_heading3_tag" "tag_7699_compare_heading3",
  	"version_l7699_compare_heading4_html" varchar,
  	"version_l7699_compare_heading4_tag" "tag_7699_compare_heading4",
  	"version_l7699_compare_heading5_html" varchar,
  	"version_l7699_compare_heading5_tag" "tag_7699_compare_heading5",
  	"version_l7699_compare_heading6_html" varchar,
  	"version_l7699_compare_heading6_tag" "tag_7699_compare_heading6",
  	"version_l7699_compare_heading7_html" varchar,
  	"version_l7699_compare_heading7_tag" "tag_7699_compare_heading7",
  	"version_l7699_compare_heading8_html" varchar,
  	"version_l7699_compare_heading8_tag" "tag_7699_compare_heading8",
  	"version_l7699_compare_icon1" jsonb,
  	"version_l7699_compare_heading9_html" varchar,
  	"version_l7699_compare_heading9_tag" "tag_7699_compare_heading9",
  	"version_l7699_compare_icon2" jsonb,
  	"version_l7699_compare_photo1_media_id" integer,
  	"version_l7699_compare_photo1_src" varchar,
  	"version_l7699_compare_photo1_alt" varchar,
  	"version_l7699_compare_heading10_html" varchar,
  	"version_l7699_compare_heading10_tag" "tag_7699_compare_heading10",
  	"version_l7699_compare_button1_label" varchar,
  	"version_l7699_compare_button1_href" varchar,
  	"version_l7699_compare_photo2_media_id" integer,
  	"version_l7699_compare_photo2_src" varchar,
  	"version_l7699_compare_photo2_alt" varchar,
  	"version_l7699_compare_text3" varchar,
  	"version_l7699_marquee_html1" varchar,
  	"version_l7699_financing_text1" varchar,
  	"version_l7699_financing_heading1_html" varchar,
  	"version_l7699_financing_heading1_tag" "tag_7699_financing_heading1",
  	"version_l7699_financing_text2" varchar,
  	"version_l7699_financing_button1_label" varchar,
  	"version_l7699_financing_button1_href" varchar,
  	"version_l7699_reviews_html1" varchar,
  	"version_l7699_dream_photo1_media_id" integer,
  	"version_l7699_dream_photo1_src" varchar,
  	"version_l7699_dream_photo1_alt" varchar,
  	"version_l7699_dream_heading1_html" varchar,
  	"version_l7699_dream_heading1_tag" "tag_7699_dream_heading1",
  	"version_l7699_dream_text1" varchar,
  	"version_l7699_dream_button1_label" varchar,
  	"version_l7699_dream_button1_href" varchar,
  	"version_l7699_dream_heading2_html" varchar,
  	"version_l7699_dream_heading2_tag" "tag_7699_dream_heading2",
  	"version_l7699_faq_heading1_html" varchar,
  	"version_l7699_faq_heading1_tag" "tag_7699_faq_heading1",
  	"version_l7699_faq_text1" varchar,
  	"version_l7699_faq_text2" varchar,
  	"version_l7699_faq_button1_label" varchar,
  	"version_l7699_faq_button1_href" varchar,
  	"version_l29170_hero_text1" varchar,
  	"version_l29170_hero_title_html" varchar,
  	"version_l29170_hero_title_tag" "tag_29170_hero_title",
  	"version_l29170_hero_text2" varchar,
  	"version_l29170_hero_button1_label" varchar,
  	"version_l29170_hero_button1_href" varchar,
  	"version_l29170_hero_photo1_media_id" integer,
  	"version_l29170_hero_photo1_src" varchar,
  	"version_l29170_hero_photo1_alt" varchar,
  	"version_l29170_hero_button2_label" varchar,
  	"version_l29170_hero_button2_href" varchar,
  	"version_l29170_trusted_heading1_html" varchar,
  	"version_l29170_trusted_heading1_tag" "tag_29170_trusted_heading1",
  	"version_l29170_trusted_text1" varchar,
  	"version_l29170_trusted_photo1_media_id" integer,
  	"version_l29170_trusted_photo1_src" varchar,
  	"version_l29170_trusted_photo1_alt" varchar,
  	"version_l29170_trusted_photo2_media_id" integer,
  	"version_l29170_trusted_photo2_src" varchar,
  	"version_l29170_trusted_photo2_alt" varchar,
  	"version_l29170_trusted_photo3_media_id" integer,
  	"version_l29170_trusted_photo3_src" varchar,
  	"version_l29170_trusted_photo3_alt" varchar,
  	"version_l29170_trusted_photo4_media_id" integer,
  	"version_l29170_trusted_photo4_src" varchar,
  	"version_l29170_trusted_photo4_alt" varchar,
  	"version_l29170_trusted_counter1_title" varchar,
  	"version_l29170_trusted_counter1_prefix" varchar,
  	"version_l29170_trusted_counter1_from" varchar,
  	"version_l29170_trusted_counter1_to" varchar,
  	"version_l29170_trusted_counter1_duration" varchar,
  	"version_l29170_trusted_counter1_delimiter" varchar,
  	"version_l29170_trusted_counter1_shown" varchar,
  	"version_l29170_trusted_counter1_suffix" varchar,
  	"version_l29170_trusted_counter2_title" varchar,
  	"version_l29170_trusted_counter2_prefix" varchar,
  	"version_l29170_trusted_counter2_from" varchar,
  	"version_l29170_trusted_counter2_to" varchar,
  	"version_l29170_trusted_counter2_duration" varchar,
  	"version_l29170_trusted_counter2_delimiter" varchar,
  	"version_l29170_trusted_counter2_shown" varchar,
  	"version_l29170_trusted_counter2_suffix" varchar,
  	"version_l29170_regulations_photo1_media_id" integer,
  	"version_l29170_regulations_photo1_src" varchar,
  	"version_l29170_regulations_photo1_alt" varchar,
  	"version_l29170_regulations_heading1_html" varchar,
  	"version_l29170_regulations_heading1_tag" "tag_29170_regulations_heading1",
  	"version_l29170_regulations_text1" varchar,
  	"version_l29170_types_text1" varchar,
  	"version_l29170_types_heading1_html" varchar,
  	"version_l29170_types_heading1_tag" "tag_29170_types_heading1",
  	"version_l29170_types_text2" varchar,
  	"version_l29170_types_heading2_html" varchar,
  	"version_l29170_types_heading2_tag" "tag_29170_types_heading2",
  	"version_l29170_types_text3" varchar,
  	"version_l29170_types_heading3_html" varchar,
  	"version_l29170_types_heading3_tag" "tag_29170_types_heading3",
  	"version_l29170_types_text4" varchar,
  	"version_l29170_types_heading4_html" varchar,
  	"version_l29170_types_heading4_tag" "tag_29170_types_heading4",
  	"version_l29170_types_text5" varchar,
  	"version_l29170_cost_heading1_html" varchar,
  	"version_l29170_cost_heading1_tag" "tag_29170_cost_heading1",
  	"version_l29170_cost_text1" varchar,
  	"version_l29170_cost_button1_label" varchar,
  	"version_l29170_cost_button1_href" varchar,
  	"version_l29170_projects_projects" jsonb,
  	"version_l29170_process_text1" varchar,
  	"version_l29170_process_heading1_html" varchar,
  	"version_l29170_process_heading1_tag" "tag_29170_process_heading1",
  	"version_l29170_process_text2" varchar,
  	"version_l29170_process_photo1_media_id" integer,
  	"version_l29170_process_photo1_src" varchar,
  	"version_l29170_process_photo1_alt" varchar,
  	"version_l29170_reasons_text1" varchar,
  	"version_l29170_reasons_heading1_html" varchar,
  	"version_l29170_reasons_heading1_tag" "tag_29170_reasons_heading1",
  	"version_l29170_reasons_photo1_media_id" integer,
  	"version_l29170_reasons_photo1_src" varchar,
  	"version_l29170_reasons_photo1_alt" varchar,
  	"version_l29170_reasons_photo2_media_id" integer,
  	"version_l29170_reasons_photo2_src" varchar,
  	"version_l29170_reasons_photo2_alt" varchar,
  	"version_l29170_reasons_photo3_media_id" integer,
  	"version_l29170_reasons_photo3_src" varchar,
  	"version_l29170_reasons_photo3_alt" varchar,
  	"version_l29170_reasons_text2" varchar,
  	"version_l29170_reasons_photo4_media_id" integer,
  	"version_l29170_reasons_photo4_src" varchar,
  	"version_l29170_reasons_photo4_alt" varchar,
  	"version_l29170_reasons_heading2_html" varchar,
  	"version_l29170_reasons_heading2_tag" "tag_29170_reasons_heading2",
  	"version_l29170_reasons_text3" varchar,
  	"version_l29170_reasons_photo5_media_id" integer,
  	"version_l29170_reasons_photo5_src" varchar,
  	"version_l29170_reasons_photo5_alt" varchar,
  	"version_l29170_reasons_heading3_html" varchar,
  	"version_l29170_reasons_heading3_tag" "tag_29170_reasons_heading3",
  	"version_l29170_reasons_text4" varchar,
  	"version_l29170_reasons_photo6_media_id" integer,
  	"version_l29170_reasons_photo6_src" varchar,
  	"version_l29170_reasons_photo6_alt" varchar,
  	"version_l29170_reasons_heading4_html" varchar,
  	"version_l29170_reasons_heading4_tag" "tag_29170_reasons_heading4",
  	"version_l29170_reasons_text5" varchar,
  	"version_l29170_reasons_photo7_media_id" integer,
  	"version_l29170_reasons_photo7_src" varchar,
  	"version_l29170_reasons_photo7_alt" varchar,
  	"version_l29170_reasons_heading5_html" varchar,
  	"version_l29170_reasons_heading5_tag" "tag_29170_reasons_heading5",
  	"version_l29170_reasons_text6" varchar,
  	"version_l29170_estimate_text1" varchar,
  	"version_l29170_estimate_heading1_html" varchar,
  	"version_l29170_estimate_heading1_tag" "tag_29170_estimate_heading1",
  	"version_l29170_estimate_text2" varchar,
  	"version_l29170_estimate_button1_label" varchar,
  	"version_l29170_estimate_button1_href" varchar,
  	"version_l29183_hero_text1" varchar,
  	"version_l29183_hero_heading1_html" varchar,
  	"version_l29183_hero_heading1_tag" "tag_29183_hero_heading1",
  	"version_l29183_hero_text2" varchar,
  	"version_l29183_hero_text3" varchar,
  	"version_l29183_hero_button1_label" varchar,
  	"version_l29183_hero_button1_href" varchar,
  	"version_l29183_hero_photo1_media_id" integer,
  	"version_l29183_hero_photo1_src" varchar,
  	"version_l29183_hero_photo1_alt" varchar,
  	"version_l29183_hero_heading2_html" varchar,
  	"version_l29183_hero_heading2_tag" "tag_29183_hero_heading2",
  	"version_l29183_coverage_text1" varchar,
  	"version_l29183_coverage_heading1_html" varchar,
  	"version_l29183_coverage_heading1_tag" "tag_29183_coverage_heading1",
  	"version_l29183_coverage_text2" varchar,
  	"version_l29183_coverage_heading2_html" varchar,
  	"version_l29183_coverage_heading2_tag" "tag_29183_coverage_heading2",
  	"version_l29183_coverage_text3" varchar,
  	"version_l29183_coverage_heading3_html" varchar,
  	"version_l29183_coverage_heading3_tag" "tag_29183_coverage_heading3",
  	"version_l29183_coverage_text4" varchar,
  	"version_l29183_directory_text1" varchar,
  	"version_l29183_directory_heading1_html" varchar,
  	"version_l29183_directory_heading1_tag" "tag_29183_directory_heading1",
  	"version_l29183_directory_text2" varchar,
  	"version_l29183_directory_cities" jsonb,
  	"version_l29183_why_text1" varchar,
  	"version_l29183_why_heading1_html" varchar,
  	"version_l29183_why_heading1_tag" "tag_29183_why_heading1",
  	"version_l29183_why_text2" varchar,
  	"version_l29183_why_photo1_media_id" integer,
  	"version_l29183_why_photo1_src" varchar,
  	"version_l29183_why_photo1_alt" varchar,
  	"version_l29183_why_heading2_html" varchar,
  	"version_l29183_why_heading2_tag" "tag_29183_why_heading2",
  	"version_l29183_why_text3" varchar,
  	"version_l29183_why_photo2_media_id" integer,
  	"version_l29183_why_photo2_src" varchar,
  	"version_l29183_why_photo2_alt" varchar,
  	"version_l29183_why_heading3_html" varchar,
  	"version_l29183_why_heading3_tag" "tag_29183_why_heading3",
  	"version_l29183_why_text4" varchar,
  	"version_l29183_why_photo3_media_id" integer,
  	"version_l29183_why_photo3_src" varchar,
  	"version_l29183_why_photo3_alt" varchar,
  	"version_l29183_why_heading4_html" varchar,
  	"version_l29183_why_heading4_tag" "tag_29183_why_heading4",
  	"version_l29183_why_text5" varchar,
  	"version_l29183_why_photo4_media_id" integer,
  	"version_l29183_why_photo4_src" varchar,
  	"version_l29183_why_photo4_alt" varchar,
  	"version_l29183_why_heading5_html" varchar,
  	"version_l29183_why_heading5_tag" "tag_29183_why_heading5",
  	"version_l29183_why_text6" varchar,
  	"version_l29183_one_team_photo1_media_id" integer,
  	"version_l29183_one_team_photo1_src" varchar,
  	"version_l29183_one_team_photo1_alt" varchar,
  	"version_l29183_one_team_photo2_media_id" integer,
  	"version_l29183_one_team_photo2_src" varchar,
  	"version_l29183_one_team_photo2_alt" varchar,
  	"version_l29183_one_team_heading1_html" varchar,
  	"version_l29183_one_team_heading1_tag" "tag_29183_oneTeam_heading1",
  	"version_l29183_one_team_text1" varchar,
  	"version_l29183_one_team_photo3_media_id" integer,
  	"version_l29183_one_team_photo3_src" varchar,
  	"version_l29183_one_team_photo3_alt" varchar,
  	"version_l29183_one_team_photo4_media_id" integer,
  	"version_l29183_one_team_photo4_src" varchar,
  	"version_l29183_one_team_photo4_alt" varchar,
  	"version_l29183_one_team_heading2_html" varchar,
  	"version_l29183_one_team_heading2_tag" "tag_29183_oneTeam_heading2",
  	"version_l29183_one_team_text2" varchar,
  	"version_l29183_estimate_text1" varchar,
  	"version_l29183_estimate_heading1_html" varchar,
  	"version_l29183_estimate_heading1_tag" "tag_29183_estimate_heading1",
  	"version_l29183_estimate_text2" varchar,
  	"version_l29183_estimate_button1_label" varchar,
  	"version_l29183_estimate_button1_href" varchar,
  	"version__status" "enum__city_layouts_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "city_layouts_l7699_hero_list1_items" ADD CONSTRAINT "city_layouts_l7699_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_hero_list2_items" ADD CONSTRAINT "city_layouts_l7699_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_hero_list3_items" ADD CONSTRAINT "city_layouts_l7699_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_compare_list1_items" ADD CONSTRAINT "city_layouts_l7699_compare_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_compare_list2_items" ADD CONSTRAINT "city_layouts_l7699_compare_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_compare_list3_items" ADD CONSTRAINT "city_layouts_l7699_compare_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_compare_list4_items" ADD CONSTRAINT "city_layouts_l7699_compare_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_compare_list5_items" ADD CONSTRAINT "city_layouts_l7699_compare_list5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_financing_list1_items" ADD CONSTRAINT "city_layouts_l7699_financing_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_dream_list1_items" ADD CONSTRAINT "city_layouts_l7699_dream_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l7699_faq_questions_items" ADD CONSTRAINT "city_layouts_l7699_faq_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29170_hero_list1_items" ADD CONSTRAINT "city_layouts_l29170_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29170_hero_list2_items" ADD CONSTRAINT "city_layouts_l29170_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29170_hero_list3_items" ADD CONSTRAINT "city_layouts_l29170_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29170_hero_list4_items" ADD CONSTRAINT "city_layouts_l29170_hero_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29183_hero_list1_items" ADD CONSTRAINT "city_layouts_l29183_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29183_hero_list2_items" ADD CONSTRAINT "city_layouts_l29183_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts_l29183_hero_list3_items" ADD CONSTRAINT "city_layouts_l29183_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_layouts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_stats_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_stats_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_stats_photo2_media_id_media_id_fk" FOREIGN KEY ("l7699_stats_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_stats_photo3_media_id_media_id_fk" FOREIGN KEY ("l7699_stats_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_stats_photo4_media_id_media_id_fk" FOREIGN KEY ("l7699_stats_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_reasons_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_reasons_photo2_media_id_media_id_fk" FOREIGN KEY ("l7699_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_types_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_types_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_process_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_process_photo2_media_id_media_id_fk" FOREIGN KEY ("l7699_process_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_process_photo3_media_id_media_id_fk" FOREIGN KEY ("l7699_process_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_process_photo4_media_id_media_id_fk" FOREIGN KEY ("l7699_process_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_compare_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_compare_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_compare_photo2_media_id_media_id_fk" FOREIGN KEY ("l7699_compare_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l7699_dream_photo1_media_id_media_id_fk" FOREIGN KEY ("l7699_dream_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("l29170_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_trusted_photo1_media_id_media_id_fk" FOREIGN KEY ("l29170_trusted_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_trusted_photo2_media_id_media_id_fk" FOREIGN KEY ("l29170_trusted_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_trusted_photo3_media_id_media_id_fk" FOREIGN KEY ("l29170_trusted_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_trusted_photo4_media_id_media_id_fk" FOREIGN KEY ("l29170_trusted_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_regulations_photo1_media_id_media_id_fk" FOREIGN KEY ("l29170_regulations_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_process_photo1_media_id_media_id_fk" FOREIGN KEY ("l29170_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo1_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo2_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo3_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo4_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo5_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo5_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo6_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo6_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29170_reasons_photo7_media_id_media_id_fk" FOREIGN KEY ("l29170_reasons_photo7_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("l29183_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_why_photo1_media_id_media_id_fk" FOREIGN KEY ("l29183_why_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_why_photo2_media_id_media_id_fk" FOREIGN KEY ("l29183_why_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_why_photo3_media_id_media_id_fk" FOREIGN KEY ("l29183_why_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_why_photo4_media_id_media_id_fk" FOREIGN KEY ("l29183_why_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_one_team_photo1_media_id_media_id_fk" FOREIGN KEY ("l29183_one_team_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_one_team_photo2_media_id_media_id_fk" FOREIGN KEY ("l29183_one_team_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_one_team_photo3_media_id_media_id_fk" FOREIGN KEY ("l29183_one_team_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_layouts" ADD CONSTRAINT "city_layouts_l29183_one_team_photo4_media_id_media_id_fk" FOREIGN KEY ("l29183_one_team_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_hero_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_hero_list2_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_hero_list3_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_compare_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_compare_list2_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_compare_list3_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_compare_list4_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_compare_list5_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_list5_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_financing_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_financing_list1_items_32f98a51_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_dream_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_dream_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l7699_faq_questions_items" ADD CONSTRAINT "_city_layouts_v_version_l7699_faq_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29170_hero_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l29170_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29170_hero_list2_items" ADD CONSTRAINT "_city_layouts_v_version_l29170_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29170_hero_list3_items" ADD CONSTRAINT "_city_layouts_v_version_l29170_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29170_hero_list4_items" ADD CONSTRAINT "_city_layouts_v_version_l29170_hero_list4_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29183_hero_list1_items" ADD CONSTRAINT "_city_layouts_v_version_l29183_hero_list1_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29183_hero_list2_items" ADD CONSTRAINT "_city_layouts_v_version_l29183_hero_list2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v_version_l29183_hero_list3_items" ADD CONSTRAINT "_city_layouts_v_version_l29183_hero_list3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_city_layouts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l7699_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_stats_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l7699_stats_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_stats_photo2_media_id_media_id_fk" FOREIGN KEY ("version_l7699_stats_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_stats_photo3_media_id_media_id_fk" FOREIGN KEY ("version_l7699_stats_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_stats_photo4_media_id_media_id_fk" FOREIGN KEY ("version_l7699_stats_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_types_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l7699_types_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_dream_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l7699_dream_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l29170_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_hero_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l29183_hero_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_why_photo1_media_id_media_id_fk" FOREIGN KEY ("version_l29183_why_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_why_photo2_media_id_media_id_fk" FOREIGN KEY ("version_l29183_why_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_why_photo3_media_id_media_id_fk" FOREIGN KEY ("version_l29183_why_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_why_photo4_media_id_media_id_fk" FOREIGN KEY ("version_l29183_why_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_reasons_photo1_media__dc73178f_fk" FOREIGN KEY ("version_l7699_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_reasons_photo2_media__69004c14_fk" FOREIGN KEY ("version_l7699_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_process_photo1_media__f079862f_fk" FOREIGN KEY ("version_l7699_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_process_photo2_media__a616a1b4_fk" FOREIGN KEY ("version_l7699_process_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_process_photo3_media__d38fe639_fk" FOREIGN KEY ("version_l7699_process_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_process_photo4_media__1aa2f4fe_fk" FOREIGN KEY ("version_l7699_process_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_photo1_media__5fbff221_fk" FOREIGN KEY ("version_l7699_compare_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l7699_compare_photo2_media__9a483cda_fk" FOREIGN KEY ("version_l7699_compare_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_trusted_photo1_media_cd8d528d_fk" FOREIGN KEY ("version_l29170_trusted_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_trusted_photo2_media_7a8e9186_fk" FOREIGN KEY ("version_l29170_trusted_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_trusted_photo3_media_80bc9f93_fk" FOREIGN KEY ("version_l29170_trusted_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_trusted_photo4_media_09017e1c_fk" FOREIGN KEY ("version_l29170_trusted_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_regulations_photo1_m_530e0193_fk" FOREIGN KEY ("version_l29170_regulations_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_process_photo1_media_e236a4bf_fk" FOREIGN KEY ("version_l29170_process_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo1_media_81a0653f_fk" FOREIGN KEY ("version_l29170_reasons_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo2_media_30b82b44_fk" FOREIGN KEY ("version_l29170_reasons_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo3_media_6a36c009_fk" FOREIGN KEY ("version_l29170_reasons_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo4_media_13712b8e_fk" FOREIGN KEY ("version_l29170_reasons_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo5_media_353bf8bb_fk" FOREIGN KEY ("version_l29170_reasons_photo5_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo6_media_86fedaa0_fk" FOREIGN KEY ("version_l29170_reasons_photo6_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29170_reasons_photo7_media_9f73c875_fk" FOREIGN KEY ("version_l29170_reasons_photo7_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_one_team_photo1_medi_8d7ce71c_fk" FOREIGN KEY ("version_l29183_one_team_photo1_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_one_team_photo2_medi_a31201d7_fk" FOREIGN KEY ("version_l29183_one_team_photo2_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_one_team_photo3_medi_2dfebc3a_fk" FOREIGN KEY ("version_l29183_one_team_photo3_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_city_layouts_v" ADD CONSTRAINT "_city_layouts_v_version_l29183_one_team_photo4_medi_5208bb8d_fk" FOREIGN KEY ("version_l29183_one_team_photo4_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "city_layouts_l7699_hero_list1_items_order_idx" ON "city_layouts_l7699_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_hero_list1_items_parent_id_idx" ON "city_layouts_l7699_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_hero_list2_items_order_idx" ON "city_layouts_l7699_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_hero_list2_items_parent_id_idx" ON "city_layouts_l7699_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_hero_list3_items_order_idx" ON "city_layouts_l7699_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_hero_list3_items_parent_id_idx" ON "city_layouts_l7699_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_compare_list1_items_order_idx" ON "city_layouts_l7699_compare_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_compare_list1_items_parent_id_idx" ON "city_layouts_l7699_compare_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_compare_list2_items_order_idx" ON "city_layouts_l7699_compare_list2_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_compare_list2_items_parent_id_idx" ON "city_layouts_l7699_compare_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_compare_list3_items_order_idx" ON "city_layouts_l7699_compare_list3_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_compare_list3_items_parent_id_idx" ON "city_layouts_l7699_compare_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_compare_list4_items_order_idx" ON "city_layouts_l7699_compare_list4_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_compare_list4_items_parent_id_idx" ON "city_layouts_l7699_compare_list4_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_compare_list5_items_order_idx" ON "city_layouts_l7699_compare_list5_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_compare_list5_items_parent_id_idx" ON "city_layouts_l7699_compare_list5_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_financing_list1_items_order_idx" ON "city_layouts_l7699_financing_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_financing_list1_items_parent_id_idx" ON "city_layouts_l7699_financing_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_dream_list1_items_order_idx" ON "city_layouts_l7699_dream_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_dream_list1_items_parent_id_idx" ON "city_layouts_l7699_dream_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_faq_questions_items_order_idx" ON "city_layouts_l7699_faq_questions_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l7699_faq_questions_items_parent_id_idx" ON "city_layouts_l7699_faq_questions_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29170_hero_list1_items_order_idx" ON "city_layouts_l29170_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29170_hero_list1_items_parent_id_idx" ON "city_layouts_l29170_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29170_hero_list2_items_order_idx" ON "city_layouts_l29170_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29170_hero_list2_items_parent_id_idx" ON "city_layouts_l29170_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29170_hero_list3_items_order_idx" ON "city_layouts_l29170_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29170_hero_list3_items_parent_id_idx" ON "city_layouts_l29170_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29170_hero_list4_items_order_idx" ON "city_layouts_l29170_hero_list4_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29170_hero_list4_items_parent_id_idx" ON "city_layouts_l29170_hero_list4_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29183_hero_list1_items_order_idx" ON "city_layouts_l29183_hero_list1_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29183_hero_list1_items_parent_id_idx" ON "city_layouts_l29183_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29183_hero_list2_items_order_idx" ON "city_layouts_l29183_hero_list2_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29183_hero_list2_items_parent_id_idx" ON "city_layouts_l29183_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l29183_hero_list3_items_order_idx" ON "city_layouts_l29183_hero_list3_items" USING btree ("_order");
  CREATE INDEX "city_layouts_l29183_hero_list3_items_parent_id_idx" ON "city_layouts_l29183_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "city_layouts_l7699_hero_photo1_l7699_hero_photo1_media_idx" ON "city_layouts" USING btree ("l7699_hero_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_stats_photo1_l7699_stats_photo1_media_idx" ON "city_layouts" USING btree ("l7699_stats_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_stats_photo2_l7699_stats_photo2_media_idx" ON "city_layouts" USING btree ("l7699_stats_photo2_media_id");
  CREATE INDEX "city_layouts_l7699_stats_photo3_l7699_stats_photo3_media_idx" ON "city_layouts" USING btree ("l7699_stats_photo3_media_id");
  CREATE INDEX "city_layouts_l7699_stats_photo4_l7699_stats_photo4_media_idx" ON "city_layouts" USING btree ("l7699_stats_photo4_media_id");
  CREATE INDEX "city_layouts_l7699_reasons_photo1_l7699_reasons_photo1_m_idx" ON "city_layouts" USING btree ("l7699_reasons_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_reasons_photo2_l7699_reasons_photo2_m_idx" ON "city_layouts" USING btree ("l7699_reasons_photo2_media_id");
  CREATE INDEX "city_layouts_l7699_types_photo1_l7699_types_photo1_media_idx" ON "city_layouts" USING btree ("l7699_types_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_process_photo1_l7699_process_photo1_m_idx" ON "city_layouts" USING btree ("l7699_process_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_process_photo2_l7699_process_photo2_m_idx" ON "city_layouts" USING btree ("l7699_process_photo2_media_id");
  CREATE INDEX "city_layouts_l7699_process_photo3_l7699_process_photo3_m_idx" ON "city_layouts" USING btree ("l7699_process_photo3_media_id");
  CREATE INDEX "city_layouts_l7699_process_photo4_l7699_process_photo4_m_idx" ON "city_layouts" USING btree ("l7699_process_photo4_media_id");
  CREATE INDEX "city_layouts_l7699_compare_photo1_l7699_compare_photo1_m_idx" ON "city_layouts" USING btree ("l7699_compare_photo1_media_id");
  CREATE INDEX "city_layouts_l7699_compare_photo2_l7699_compare_photo2_m_idx" ON "city_layouts" USING btree ("l7699_compare_photo2_media_id");
  CREATE INDEX "city_layouts_l7699_dream_photo1_l7699_dream_photo1_media_idx" ON "city_layouts" USING btree ("l7699_dream_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_hero_photo1_l29170_hero_photo1_media_idx" ON "city_layouts" USING btree ("l29170_hero_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_trusted_photo1_l29170_trusted_photo1_idx" ON "city_layouts" USING btree ("l29170_trusted_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_trusted_photo2_l29170_trusted_photo2_idx" ON "city_layouts" USING btree ("l29170_trusted_photo2_media_id");
  CREATE INDEX "city_layouts_l29170_trusted_photo3_l29170_trusted_photo3_idx" ON "city_layouts" USING btree ("l29170_trusted_photo3_media_id");
  CREATE INDEX "city_layouts_l29170_trusted_photo4_l29170_trusted_photo4_idx" ON "city_layouts" USING btree ("l29170_trusted_photo4_media_id");
  CREATE INDEX "city_layouts_l29170_regulations_photo1_l29170_regulation_idx" ON "city_layouts" USING btree ("l29170_regulations_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_process_photo1_l29170_process_photo1_idx" ON "city_layouts" USING btree ("l29170_process_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo1_l29170_reasons_photo1_idx" ON "city_layouts" USING btree ("l29170_reasons_photo1_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo2_l29170_reasons_photo2_idx" ON "city_layouts" USING btree ("l29170_reasons_photo2_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo3_l29170_reasons_photo3_idx" ON "city_layouts" USING btree ("l29170_reasons_photo3_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo4_l29170_reasons_photo4_idx" ON "city_layouts" USING btree ("l29170_reasons_photo4_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo5_l29170_reasons_photo5_idx" ON "city_layouts" USING btree ("l29170_reasons_photo5_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo6_l29170_reasons_photo6_idx" ON "city_layouts" USING btree ("l29170_reasons_photo6_media_id");
  CREATE INDEX "city_layouts_l29170_reasons_photo7_l29170_reasons_photo7_idx" ON "city_layouts" USING btree ("l29170_reasons_photo7_media_id");
  CREATE INDEX "city_layouts_l29183_hero_photo1_l29183_hero_photo1_media_idx" ON "city_layouts" USING btree ("l29183_hero_photo1_media_id");
  CREATE INDEX "city_layouts_l29183_why_photo1_l29183_why_photo1_media_idx" ON "city_layouts" USING btree ("l29183_why_photo1_media_id");
  CREATE INDEX "city_layouts_l29183_why_photo2_l29183_why_photo2_media_idx" ON "city_layouts" USING btree ("l29183_why_photo2_media_id");
  CREATE INDEX "city_layouts_l29183_why_photo3_l29183_why_photo3_media_idx" ON "city_layouts" USING btree ("l29183_why_photo3_media_id");
  CREATE INDEX "city_layouts_l29183_why_photo4_l29183_why_photo4_media_idx" ON "city_layouts" USING btree ("l29183_why_photo4_media_id");
  CREATE INDEX "city_layouts_l29183_one_team_photo1_l29183_one_team_phot_idx" ON "city_layouts" USING btree ("l29183_one_team_photo1_media_id");
  CREATE INDEX "city_layouts_l29183_one_team_photo2_l29183_one_team_phot_idx" ON "city_layouts" USING btree ("l29183_one_team_photo2_media_id");
  CREATE INDEX "city_layouts_l29183_one_team_photo3_l29183_one_team_phot_idx" ON "city_layouts" USING btree ("l29183_one_team_photo3_media_id");
  CREATE INDEX "city_layouts_l29183_one_team_photo4_l29183_one_team_phot_idx" ON "city_layouts" USING btree ("l29183_one_team_photo4_media_id");
  CREATE INDEX "city_layouts__status_idx" ON "city_layouts" USING btree ("_status");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list1_items_order_idx" ON "_city_layouts_v_version_l7699_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list1_items_parent_id_idx" ON "_city_layouts_v_version_l7699_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list2_items_order_idx" ON "_city_layouts_v_version_l7699_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list2_items_parent_id_idx" ON "_city_layouts_v_version_l7699_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list3_items_order_idx" ON "_city_layouts_v_version_l7699_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_list3_items_parent_id_idx" ON "_city_layouts_v_version_l7699_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list1_items_order_idx" ON "_city_layouts_v_version_l7699_compare_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list1_items_parent_id_idx" ON "_city_layouts_v_version_l7699_compare_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list2_items_order_idx" ON "_city_layouts_v_version_l7699_compare_list2_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list2_items_parent_id_idx" ON "_city_layouts_v_version_l7699_compare_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list3_items_order_idx" ON "_city_layouts_v_version_l7699_compare_list3_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list3_items_parent_id_idx" ON "_city_layouts_v_version_l7699_compare_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list4_items_order_idx" ON "_city_layouts_v_version_l7699_compare_list4_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list4_items_parent_id_idx" ON "_city_layouts_v_version_l7699_compare_list4_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list5_items_order_idx" ON "_city_layouts_v_version_l7699_compare_list5_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_list5_items_parent_id_idx" ON "_city_layouts_v_version_l7699_compare_list5_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_financing_list1_items_order_idx" ON "_city_layouts_v_version_l7699_financing_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_financing_list1_item_cd33ba99_idx" ON "_city_layouts_v_version_l7699_financing_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_dream_list1_items_order_idx" ON "_city_layouts_v_version_l7699_dream_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_dream_list1_items_parent_id_idx" ON "_city_layouts_v_version_l7699_dream_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_faq_questions_items_order_idx" ON "_city_layouts_v_version_l7699_faq_questions_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l7699_faq_questions_items_parent_id_idx" ON "_city_layouts_v_version_l7699_faq_questions_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list1_items_order_idx" ON "_city_layouts_v_version_l29170_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list1_items_parent_id_idx" ON "_city_layouts_v_version_l29170_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list2_items_order_idx" ON "_city_layouts_v_version_l29170_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list2_items_parent_id_idx" ON "_city_layouts_v_version_l29170_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list3_items_order_idx" ON "_city_layouts_v_version_l29170_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list3_items_parent_id_idx" ON "_city_layouts_v_version_l29170_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list4_items_order_idx" ON "_city_layouts_v_version_l29170_hero_list4_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_list4_items_parent_id_idx" ON "_city_layouts_v_version_l29170_hero_list4_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list1_items_order_idx" ON "_city_layouts_v_version_l29183_hero_list1_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list1_items_parent_id_idx" ON "_city_layouts_v_version_l29183_hero_list1_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list2_items_order_idx" ON "_city_layouts_v_version_l29183_hero_list2_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list2_items_parent_id_idx" ON "_city_layouts_v_version_l29183_hero_list2_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list3_items_order_idx" ON "_city_layouts_v_version_l29183_hero_list3_items" USING btree ("_order");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_list3_items_parent_id_idx" ON "_city_layouts_v_version_l29183_hero_list3_items" USING btree ("_parent_id");
  CREATE INDEX "_city_layouts_v_version_l7699_hero_photo1_version_l7699__idx" ON "_city_layouts_v" USING btree ("version_l7699_hero_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_stats_photo1_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_stats_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_stats_photo2_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_stats_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_stats_photo3_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_stats_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_stats_photo4_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_stats_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_reasons_photo1_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_reasons_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_reasons_photo2_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_reasons_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_types_photo1_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_types_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_process_photo1_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_process_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_process_photo2_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_process_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_process_photo3_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_process_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_process_photo4_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_process_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_photo1_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_compare_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_compare_photo2_version_l76_idx" ON "_city_layouts_v" USING btree ("version_l7699_compare_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l7699_dream_photo1_version_l7699_idx" ON "_city_layouts_v" USING btree ("version_l7699_dream_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_hero_photo1_version_l2917_idx" ON "_city_layouts_v" USING btree ("version_l29170_hero_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_trusted_photo1_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_trusted_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_trusted_photo2_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_trusted_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_trusted_photo3_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_trusted_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_trusted_photo4_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_trusted_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_regulations_photo1_versio_idx" ON "_city_layouts_v" USING btree ("version_l29170_regulations_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_process_photo1_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_process_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo1_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo2_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo3_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo4_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo5_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo5_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo6_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo6_media_id");
  CREATE INDEX "_city_layouts_v_version_l29170_reasons_photo7_version_l2_idx" ON "_city_layouts_v" USING btree ("version_l29170_reasons_photo7_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_hero_photo1_version_l2918_idx" ON "_city_layouts_v" USING btree ("version_l29183_hero_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_why_photo1_version_l29183_idx" ON "_city_layouts_v" USING btree ("version_l29183_why_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_why_photo2_version_l29183_idx" ON "_city_layouts_v" USING btree ("version_l29183_why_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_why_photo3_version_l29183_idx" ON "_city_layouts_v" USING btree ("version_l29183_why_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_why_photo4_version_l29183_idx" ON "_city_layouts_v" USING btree ("version_l29183_why_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_one_team_photo1_version_l_idx" ON "_city_layouts_v" USING btree ("version_l29183_one_team_photo1_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_one_team_photo2_version_l_idx" ON "_city_layouts_v" USING btree ("version_l29183_one_team_photo2_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_one_team_photo3_version_l_idx" ON "_city_layouts_v" USING btree ("version_l29183_one_team_photo3_media_id");
  CREATE INDEX "_city_layouts_v_version_l29183_one_team_photo4_version_l_idx" ON "_city_layouts_v" USING btree ("version_l29183_one_team_photo4_media_id");
  CREATE INDEX "_city_layouts_v_version_version__status_idx" ON "_city_layouts_v" USING btree ("version__status");
  CREATE INDEX "_city_layouts_v_created_at_idx" ON "_city_layouts_v" USING btree ("created_at");
  CREATE INDEX "_city_layouts_v_updated_at_idx" ON "_city_layouts_v" USING btree ("updated_at");
  CREATE INDEX "_city_layouts_v_latest_idx" ON "_city_layouts_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "city_layouts_l7699_hero_list1_items" CASCADE;
  DROP TABLE "city_layouts_l7699_hero_list2_items" CASCADE;
  DROP TABLE "city_layouts_l7699_hero_list3_items" CASCADE;
  DROP TABLE "city_layouts_l7699_compare_list1_items" CASCADE;
  DROP TABLE "city_layouts_l7699_compare_list2_items" CASCADE;
  DROP TABLE "city_layouts_l7699_compare_list3_items" CASCADE;
  DROP TABLE "city_layouts_l7699_compare_list4_items" CASCADE;
  DROP TABLE "city_layouts_l7699_compare_list5_items" CASCADE;
  DROP TABLE "city_layouts_l7699_financing_list1_items" CASCADE;
  DROP TABLE "city_layouts_l7699_dream_list1_items" CASCADE;
  DROP TABLE "city_layouts_l7699_faq_questions_items" CASCADE;
  DROP TABLE "city_layouts_l29170_hero_list1_items" CASCADE;
  DROP TABLE "city_layouts_l29170_hero_list2_items" CASCADE;
  DROP TABLE "city_layouts_l29170_hero_list3_items" CASCADE;
  DROP TABLE "city_layouts_l29170_hero_list4_items" CASCADE;
  DROP TABLE "city_layouts_l29183_hero_list1_items" CASCADE;
  DROP TABLE "city_layouts_l29183_hero_list2_items" CASCADE;
  DROP TABLE "city_layouts_l29183_hero_list3_items" CASCADE;
  DROP TABLE "city_layouts" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_hero_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_hero_list2_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_hero_list3_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_compare_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_compare_list2_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_compare_list3_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_compare_list4_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_compare_list5_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_financing_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_dream_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l7699_faq_questions_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29170_hero_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29170_hero_list2_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29170_hero_list3_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29170_hero_list4_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29183_hero_list1_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29183_hero_list2_items" CASCADE;
  DROP TABLE "_city_layouts_v_version_l29183_hero_list3_items" CASCADE;
  DROP TABLE "_city_layouts_v" CASCADE;
  DROP TYPE "public"."enum_city_layouts_status";
  DROP TYPE "public"."enum__city_layouts_v_version_status";`)
}

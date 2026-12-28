import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "posts_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_posts_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "blog_categories_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "blog_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "posts" ADD COLUMN "publish_at" timestamp(3) with time zone;
  ALTER TABLE "posts" ADD COLUMN "publish_by" numeric;
  ALTER TABLE "posts" ADD COLUMN "publish_problem" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_publish_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v" ADD COLUMN "version_publish_by" numeric;
  ALTER TABLE "_posts_v" ADD COLUMN "version_publish_problem" varchar;
  ALTER TABLE "posts_texts" ADD CONSTRAINT "posts_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_texts" ADD CONSTRAINT "_posts_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_categories_categories" ADD CONSTRAINT "blog_categories_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_texts_order_parent" ON "posts_texts" USING btree ("order","parent_id");
  CREATE INDEX "_posts_v_texts_order_parent" ON "_posts_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "blog_categories_categories_order_idx" ON "blog_categories_categories" USING btree ("_order");
  CREATE INDEX "blog_categories_categories_parent_id_idx" ON "blog_categories_categories" USING btree ("_parent_id");
  CREATE INDEX "posts_publish_at_idx" ON "posts" USING btree ("publish_at");
  CREATE INDEX "_posts_v_version_version_publish_at_idx" ON "_posts_v" USING btree ("version_publish_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_categories_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_categories" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_texts" CASCADE;
  DROP TABLE "_posts_v_texts" CASCADE;
  DROP TABLE "blog_categories_categories" CASCADE;
  DROP TABLE "blog_categories" CASCADE;
  DROP INDEX "posts_publish_at_idx";
  DROP INDEX "_posts_v_version_version_publish_at_idx";
  ALTER TABLE "posts" DROP COLUMN "publish_at";
  ALTER TABLE "posts" DROP COLUMN "publish_by";
  ALTER TABLE "posts" DROP COLUMN "publish_problem";
  ALTER TABLE "_posts_v" DROP COLUMN "version_publish_at";
  ALTER TABLE "_posts_v" DROP COLUMN "version_publish_by";
  ALTER TABLE "_posts_v" DROP COLUMN "version_publish_problem";`)
}

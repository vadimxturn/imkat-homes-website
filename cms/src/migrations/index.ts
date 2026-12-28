import * as migration_20261217_101033_initial from './20261217_101033_initial';
import * as migration_20261217_110125_add_media from './20261217_110125_add_media';
import * as migration_20261217_110634_add_content_types from './20261217_110634_add_content_types';
import * as migration_20261218_055741_add_city_layouts from './20261218_055741_add_city_layouts';
import * as migration_20261218_060958_add_seo_role from './20261218_060958_add_seo_role';
import * as migration_20261218_072249_add_seo_pages from './20261218_072249_add_seo_pages';
import * as migration_20261219_062106_project_pages from './20261219_062106_project_pages';
import * as migration_20261221_060445_client_city_pages from './20261221_060445_client_city_pages';
import * as migration_20261221_100947_roles_sites from './20261221_100947_roles_sites';
import * as migration_20261221_102410_sites_as_text from './20261221_102410_sites_as_text';
import * as migration_20261221_102551_franchises from './20261221_102551_franchises';
import * as migration_20261222_063503_site_pages from './20261222_063503_site_pages';
import * as migration_20261222_070219_new_entries from './20261222_070219_new_entries';
import * as migration_20261222_070822_blog_posts from './20261222_070822_blog_posts';
import * as migration_20261222_080309_cms12_editors from './20261222_080309_cms12_editors';
import * as migration_20261224_101844_franchise_canonical from './20261224_101844_franchise_canonical';
import * as migration_20261224_103755_cms21_take_down from './20261224_103755_cms21_take_down';
import * as migration_20261225_065953_cms33_old_city_screens from './20261225_065953_cms33_old_city_screens';
import * as migration_20261225_080121_cms45_regional_office from './20261225_080121_cms45_regional_office';
import * as migration_20261225_113505_cms34_blog_tools from './20261225_113505_cms34_blog_tools';
import * as migration_20261228_062851_cms31_menus_redirects from './20261228_062851_cms31_menus_redirects';

export const migrations = [
  {
    up: migration_20261217_101033_initial.up,
    down: migration_20261217_101033_initial.down,
    name: '20261217_101033_initial',
  },
  {
    up: migration_20261217_110125_add_media.up,
    down: migration_20261217_110125_add_media.down,
    name: '20261217_110125_add_media',
  },
  {
    up: migration_20261217_110634_add_content_types.up,
    down: migration_20261217_110634_add_content_types.down,
    name: '20261217_110634_add_content_types',
  },
  {
    up: migration_20261218_055741_add_city_layouts.up,
    down: migration_20261218_055741_add_city_layouts.down,
    name: '20261218_055741_add_city_layouts',
  },
  {
    up: migration_20261218_060958_add_seo_role.up,
    down: migration_20261218_060958_add_seo_role.down,
    name: '20261218_060958_add_seo_role',
  },
  {
    up: migration_20261218_072249_add_seo_pages.up,
    down: migration_20261218_072249_add_seo_pages.down,
    name: '20261218_072249_add_seo_pages',
  },
  {
    up: migration_20261219_062106_project_pages.up,
    down: migration_20261219_062106_project_pages.down,
    name: '20261219_062106_project_pages',
  },
  {
    up: migration_20261221_060445_client_city_pages.up,
    down: migration_20261221_060445_client_city_pages.down,
    name: '20261221_060445_client_city_pages',
  },
  {
    up: migration_20261221_100947_roles_sites.up,
    down: migration_20261221_100947_roles_sites.down,
    name: '20261221_100947_roles_sites',
  },
  {
    up: migration_20261221_102410_sites_as_text.up,
    down: migration_20261221_102410_sites_as_text.down,
    name: '20261221_102410_sites_as_text',
  },
  {
    up: migration_20261221_102551_franchises.up,
    down: migration_20261221_102551_franchises.down,
    name: '20261221_102551_franchises',
  },
  {
    up: migration_20261222_063503_site_pages.up,
    down: migration_20261222_063503_site_pages.down,
    name: '20261222_063503_site_pages',
  },
  {
    up: migration_20261222_070219_new_entries.up,
    down: migration_20261222_070219_new_entries.down,
    name: '20261222_070219_new_entries',
  },
  {
    up: migration_20261222_070822_blog_posts.up,
    down: migration_20261222_070822_blog_posts.down,
    name: '20261222_070822_blog_posts',
  },
  {
    up: migration_20261222_080309_cms12_editors.up,
    down: migration_20261222_080309_cms12_editors.down,
    name: '20261222_080309_cms12_editors',
  },
  {
    up: migration_20261224_101844_franchise_canonical.up,
    down: migration_20261224_101844_franchise_canonical.down,
    name: '20261224_101844_franchise_canonical',
  },
  {
    up: migration_20261224_103755_cms21_take_down.up,
    down: migration_20261224_103755_cms21_take_down.down,
    name: '20261224_103755_cms21_take_down',
  },
  {
    up: migration_20261225_065953_cms33_old_city_screens.up,
    down: migration_20261225_065953_cms33_old_city_screens.down,
    name: '20261225_065953_cms33_old_city_screens',
  },
  {
    up: migration_20261225_080121_cms45_regional_office.up,
    down: migration_20261225_080121_cms45_regional_office.down,
    name: '20261225_080121_cms45_regional_office',
  },
  {
    up: migration_20261225_113505_cms34_blog_tools.up,
    down: migration_20261225_113505_cms34_blog_tools.down,
    name: '20261225_113505_cms34_blog_tools',
  },
  {
    up: migration_20261228_062851_cms31_menus_redirects.up,
    down: migration_20261228_062851_cms31_menus_redirects.down,
    name: '20261228_062851_cms31_menus_redirects'
  },
];

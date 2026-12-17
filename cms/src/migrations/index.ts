import * as migration_20261217_101033_initial from './20261217_101033_initial';
import * as migration_20261217_110125_add_media from './20261217_110125_add_media';

export const migrations = [
  {
    up: migration_20261217_101033_initial.up,
    down: migration_20261217_101033_initial.down,
    name: '20261217_101033_initial',
  },
  {
    up: migration_20261217_110125_add_media.up,
    down: migration_20261217_110125_add_media.down,
    name: '20261217_110125_add_media'
  },
];

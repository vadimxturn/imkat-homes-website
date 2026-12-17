import * as migration_20261217_101033_initial from './20261217_101033_initial';

export const migrations = [
  {
    up: migration_20261217_101033_initial.up,
    down: migration_20261217_101033_initial.down,
    name: '20261217_101033_initial'
  },
];

// What each section holds (the model and project lists). Written by scripts/live-pages.py.
import type { ModelTabsData, ProjectListData } from '@/types/liveBlocks';

export interface AllProjectsData {
  projects: ProjectListData;
}

export interface AllModelsData {
  models: ModelTabsData;
}

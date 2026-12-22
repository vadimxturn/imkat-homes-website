'use client';
// List columns that read as words: the site's name and the publish state (UI Stacks badges)
import type { DefaultCellComponentProps } from 'payload';
import { SITES } from '../access/sites';
import { Badge } from './ui/badge';

export const SiteCell = ({ cellData }: DefaultCellComponentProps) => {
  const id = String(cellData ?? '');
  const name = id === 'main' ? 'Main site' : (SITES.find((s) => s.value === id)?.label ?? id);
  return <span className="uis"><Badge variant="outline">{name}</Badge></span>;
};

'use client';
// List columns and row titles that read as words: the site's name, a question, a reviewer (UI Stacks badges)
import { useRowLabel } from '@payloadcms/ui';
import type { DefaultCellComponentProps } from 'payload';
import { SITES } from '../access/sites';
import { Badge } from './ui/badge';

export const SiteCell = ({ cellData }: DefaultCellComponentProps) => {
  const id = String(cellData ?? '');
  const name = id === 'main' ? 'Main site' : (SITES.find((s) => s.value === id)?.label ?? id);
  return <span className="uis"><Badge variant="outline">{name}</Badge></span>;
};

// the title of a closed row in a list of questions or reviews
export const QuestionLabel = () => {
  const { data, rowNumber } = useRowLabel<{ question?: string }>();
  return <span>{data?.question || `Question ${(rowNumber ?? 0) + 1}`}</span>;
};
export const ReviewLabel = () => {
  const { data, rowNumber } = useRowLabel<{ name?: string }>();
  return <span>{data?.name || `Review ${(rowNumber ?? 0) + 1}`}</span>;
};
export const RedirectLabel = () => {
  const { data, rowNumber } = useRowLabel<{ from?: string; to?: string }>();
  return <span>{data?.from ? `${data.from} → ${data.to || '…'}` : `Redirect ${(rowNumber ?? 0) + 1}`}</span>;
};

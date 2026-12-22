'use client';
// A text with bold, links and lists as a Payload field: edited as it reads instead of as HTML (RichText.tsx)
import { useField } from '@payloadcms/ui';
import type { TextareaFieldClientProps } from 'payload';
import { RichText } from './RichText';

export function RichField({ path, field }: TextareaFieldClientProps & { path: string }) {
  const { value, setValue } = useField<string>({ path });
  const label = typeof field.label === 'string' ? field.label : 'Text';
  const hint = field.admin?.description;
  return (
    <div className="uis field-type flex flex-col gap-1.5">
      <p className="text-[13px] font-medium text-fg">{label}</p>
      {typeof hint === 'string' && <p className="text-[12.5px] text-fg-subtle">{hint}</p>}
      <RichText label={label} value={value ?? ''} onChange={setValue} />
    </div>
  );
}

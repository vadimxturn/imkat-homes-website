'use client';
// A technical field (file, key, address, layout): shown as usual to the super admin, to nobody else. Unlike
// admin.condition it leaves the field required, so the stored value and the generated types stay as they are.
import { SelectField, TextField, useAuth } from '@payloadcms/ui';
import type { SelectFieldClientProps, TextFieldClientProps } from 'payload';

export function SuperOnlyField(props: TextFieldClientProps | SelectFieldClientProps) {
  const { user } = useAuth<{ role?: string }>();
  if (user?.role !== 'super_admin') return null;
  return props.field.type === 'select' ? <SelectField {...(props as SelectFieldClientProps)} /> : <TextField {...(props as TextFieldClientProps)} />;
}

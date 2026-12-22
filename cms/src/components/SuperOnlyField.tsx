'use client';
// A technical field (file, key, address, layout): shown as usual to the super admin, to nobody else. Unlike
// admin.condition it leaves the field required, so the stored value and the generated types stay as they are.
import { SelectField, TextField, useAuth, useFormFields } from '@payloadcms/ui';
import type { SelectFieldClientProps, TextFieldClientProps } from 'payload';

type Props = TextFieldClientProps | SelectFieldClientProps;
const field = (props: Props) => (props.field.type === 'select' ? <SelectField {...(props as SelectFieldClientProps)} /> : <TextField {...(props as TextFieldClientProps)} />);

export function SuperOnlyField(props: Props) {
  const { user } = useAuth<{ role?: string }>();
  return user?.role === 'super_admin' ? field(props) : null;
}

/** The site and address of a project or event: everyone picks them for a new entry, until it is first published */
export function NewEntryField(props: Props) {
  const { user } = useAuth<{ role?: string }>();
  const published = useFormFields(([fields]) => Boolean(fields.fileSha?.value));
  return user?.role === 'super_admin' || !published ? field(props) : null;
}

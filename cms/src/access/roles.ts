// Roles (docs/rebuild-plan.md, "User roles"): admin manages users; editor edits and publishes; author saves drafts only.
import type { Access, PayloadRequest } from 'payload';

export type Role = 'admin' | 'editor' | 'author';
export const ROLES: { label: string; value: Role }[] = [
  { label: 'Admin (everything, users too)', value: 'admin' },
  { label: 'Editor (edit and publish pages)', value: 'editor' },
  { label: 'Author (drafts only, an editor publishes)', value: 'author' },
];

export const roleOf = (req: PayloadRequest): Role | undefined => (req.user as { role?: Role } | null)?.role;
export const isAdmin: Access = ({ req }) => roleOf(req) === 'admin';
export const loggedIn: Access = ({ req }) => Boolean(req.user);
export const canPublish = (req: PayloadRequest) => ['admin', 'editor'].includes(roleOf(req) ?? '');

/** Workspace roles, from most to least rights. */
export type Role = 'owner' | 'editor' | 'viewer';

export const ROLE_RANK: Readonly<Record<Role, number>> = { owner: 3, editor: 2, viewer: 1 };

/** True when `role` has at least the rights of `min`. */
export function hasRole(role: Role, min: Role): boolean {
  return ROLE_RANK[role] >= ROLE_RANK[min];
}

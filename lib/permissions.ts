import { Role } from '@/types';

export const permissions = {
  viewer: { canAdd: false, canEdit: false, canDelete: false, canExport: false },
  editor: { canAdd: true,  canEdit: true,  canDelete: false, canExport: false },
  admin:  { canAdd: true,  canEdit: true,  canDelete: true,  canExport: true  },
} satisfies Record<Role, Record<string, boolean>>;

export const can = (role: Role, action: keyof typeof permissions.admin) =>
  permissions[role][action];

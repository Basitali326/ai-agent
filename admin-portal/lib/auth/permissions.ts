import { ROLES, type Permission, type Role } from "@/types/api";

export const SESSION_COOKIE = "qiyafa_session";
export const ROLE_COOKIE = "qiyafa_role";

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  admin: ["dashboard:view", "chat:use", "users:manage"],
  agent: ["dashboard:view", "chat:use"],
  viewer: ["dashboard:view"],
};

export function isRole(value: string | undefined | null): value is Role {
  return ROLES.includes(value as Role);
}

export function hasPermission(role: Role | undefined, permission: Permission) {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

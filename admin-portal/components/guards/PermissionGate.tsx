"use client";

import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { hasPermission } from "@/lib/auth/permissions";
import type { Permission } from "@/types/api";

export function PermissionGate({
  permission,
  children,
  fallback = null,
}: {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { user, isLoading } = useAuth();
  if (isLoading || !user) return null;
  if (!hasPermission(user.role, permission)) return fallback;
  return children;
}

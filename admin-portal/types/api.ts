export const ROLES = ["admin", "agent", "viewer"] as const;

export type Role = (typeof ROLES)[number];

export type Permission = "dashboard:view" | "chat:use" | "users:manage";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface HealthResponse {
  status: string;
  application: string;
  version: string;
  database?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface ChatResponse {
  reply: string;
}

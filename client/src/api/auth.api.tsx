import { http } from "./http";
import type { AuthResponse } from "../types/auth";

export function register(data: {
  email: string;
  password: string;
}) {
  return http<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function login(data: {
  email: string;
  password: string;
}) {
  return http<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

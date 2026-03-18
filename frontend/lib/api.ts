import { API_BASE_URL, API_ROUTES } from "./constants";
import { getAccessToken } from "./auth";
import type { ApiError } from "@/types";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const token = getAccessToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers, credentials: "include" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = data as ApiError;
    throw new Error(err.message ?? `Request failed: ${res.status}`);
  }
  return data as T;
}

export const api = {
  auth: {
    register: (body: { email: string; password: string; name?: string }) =>
      apiFetch<import("@/types").AuthResult>(API_ROUTES.auth.register, {
        method: "POST",
        body: JSON.stringify(body),
      }),
    login: (body: { email: string; password: string }) =>
      apiFetch<import("@/types").AuthResult>(API_ROUTES.auth.login, {
        method: "POST",
        body: JSON.stringify(body),
      }),
    refresh: (refreshToken: string) =>
      apiFetch<import("@/types").AuthResult>(API_ROUTES.auth.refresh, {
        method: "POST",
        body: JSON.stringify({ refreshToken }),
      }),
    logout: (refreshToken?: string) =>
      fetch(`${API_BASE_URL}${API_ROUTES.auth.logout}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
        credentials: "include",
      }),
  },
  users: {
    me: () => apiFetch<import("@/types").User>(API_ROUTES.users.me),
    list: (params?: { page?: number; limit?: number }) => {
      const search = params
        ? "?" + new URLSearchParams(params as Record<string, string>).toString()
        : "";
      return apiFetch<import("@/types").PaginatedUsers>(
        API_ROUTES.users.list + search
      );
    },
    getById: (id: string) =>
      apiFetch<import("@/types").User>(API_ROUTES.users.byId(id)),
    update: (id: string, body: { name?: string; role?: import("@/types").Role }) =>
      apiFetch<import("@/types").User>(API_ROUTES.users.byId(id), {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
    delete: (id: string) =>
      fetch(`${API_BASE_URL}${API_ROUTES.users.byId(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getAccessToken()}` },
      }),
  },
  admin: {
    users: {
      list: (params?: { page?: number; limit?: number }) => {
        const search = params
          ? "?" + new URLSearchParams(params as Record<string, string>).toString()
          : "";
        return apiFetch<import("@/types").PaginatedUsers>(
          API_ROUTES.admin.users + search
        );
      },
      updateRole: (id: string, role: import("@/types").Role) =>
        apiFetch<import("@/types").User>(API_ROUTES.admin.updateRole(id), {
          method: "PATCH",
          body: JSON.stringify({ role }),
        }),
      delete: (id: string) =>
        fetch(`${API_BASE_URL}${API_ROUTES.admin.deleteUser(id)}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${getAccessToken()}` },
        }),
      getActivities: (id: string, params?: { page?: number; limit?: number }) => {
        const search = params
          ? "?" + new URLSearchParams(params as Record<string, string>).toString()
          : "";
        return apiFetch<{ data: any[]; total: number; page: number; totalPages: number }>(
          API_ROUTES.admin.userActivities(id) + search
        );
      },
    },
  },
};

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const API_ROUTES = {
  auth: {
    register: "/api/auth/register",
    login: "/api/auth/login",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
  },
  users: {
    me: "/api/users/me",
    list: "/api/users",
    byId: (id: string) => `/api/users/${id}`,
  },
  admin: {
    users: "/api/admin/users",
    userActivities: (id: string) => `/api/admin/users/${id}/activities`,
    updateRole: (id: string) => `/api/admin/users/${id}/role`,
    deleteUser: (id: string) => `/api/admin/users/${id}`,
  },
} as const;

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export type ApiError = {
  message?: string;
  errors?: Record<string, string[]>;
};

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const err = (data || {}) as ApiError;
    const msg = err.message || `Request gagal (${res.status})`;
    throw new Error(msg);
  }

  return data as T;
}

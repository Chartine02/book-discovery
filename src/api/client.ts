const API_BASE = "http://localhost:8080/api";

const getToken = (): string | null => {
  try {
    return JSON.parse(localStorage.getItem("auth") ?? "null")?.token ?? null;
  } catch {
    return null;
  }
};

export const apiFetch = async (
  path: string,
  options: RequestInit = {},
): Promise<Response> => {
  const token = getToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string>),
  };

  return fetch(`${API_BASE}${path}`, { ...options, headers });
};

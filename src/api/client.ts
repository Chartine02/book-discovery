const API_BASE = "http://localhost:8080/api";

export const apiFetch = async (
  path: string,
  options: RequestInit = {},
): Promise<Response> => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  return fetch(`${API_BASE}${path}`, { ...options, headers });
};

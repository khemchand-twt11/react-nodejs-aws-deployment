const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function http<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const userId = localStorage.getItem("userInfo");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(userId ? { "x-user-id": userId } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Request failed");
  }

  return res.json();
}

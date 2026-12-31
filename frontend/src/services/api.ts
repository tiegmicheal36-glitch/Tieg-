export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  country?: string;
  city?: string;
  estate?: string;
  avatarUrl?: string;
  status?: string;
  gender?: string;
  age?: number;
  departments?: string[];
};

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const API_URL = (configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:4000/api' : '')).replace(/\/$/, '');
const TOKEN_KEY = 'mzc_token';
const USER_KEY = 'mzc_user';

export function token(): string {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || '';
}

export function saveSession(sessionToken: string, user: User, remember = true): void {
  clearSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, sessionToken);
  storage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export function currentUser(): User | null {
  if (!token()) return null;
  try {
    const saved = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
    const user = JSON.parse(saved || 'null') as User | null;
    return user && typeof user.id === 'string' && typeof user.role === 'string' ? user : null;
  } catch {
    return null;
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error('The backend API is not configured. Set the VITE_API_URL repository variable.');
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData) && options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }
  const sessionToken = token();
  if (sessionToken) headers.set('Authorization', `Bearer ${sessionToken}`);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error('Cannot reach the backend. Check your connection and API URL.');
  }

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) {
      clearSession();
      window.dispatchEvent(new Event('mzc:unauthorized'));
    }
    const message =
      data && typeof data === 'object' && 'message' in data && typeof data.message === 'string'
        ? data.message
        : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data as T;
}

export function recordsFromResponse(response: unknown): Record<string, unknown>[] {
  if (Array.isArray(response)) return response.filter(isRecord);
  if (!isRecord(response)) return [];
  for (const key of ['items', 'records', 'lessons', 'courses', 'data']) {
    const value = response[key];
    if (Array.isArray(value)) return value.filter(isRecord);
  }
  return [];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

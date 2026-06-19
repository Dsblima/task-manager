export interface HttpErrorShape {
  readonly message: string;
  readonly issues?: readonly { path: string; message: string }[];
}

export class HttpError extends Error {
  public readonly status: number;
  public readonly payload?: HttpErrorShape;

  public constructor(status: number, message: string, payload?: HttpErrorShape) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

export function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';
}

export async function fetchJson<T>(
  path: string,
  init: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const text = await response.text();
  let data: unknown;
  if (text.length > 0) {
    try {
      data = JSON.parse(text) as unknown;
    } catch {
      data = undefined;
    }
  }

  if (!response.ok) {
    const payload = data as HttpErrorShape | undefined;
    throw new HttpError(response.status, payload?.message ?? response.statusText, payload);
  }

  return data as T;
}

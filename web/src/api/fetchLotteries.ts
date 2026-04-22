import type { Lottery } from '../types';

export async function fetchLotteries(): Promise<Lottery[]> {
  const baseUrl = import.meta.env.VITE_API_URL;
  const url = `${String(baseUrl).replace(/\/$/, '')}/lotteries`;

  const res = await fetch(url);

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = (await res.json()) as { error?: unknown };
      if (typeof data.error === 'string') message = data.error;
    } catch {
      /* ignore parse errors */
    }
    throw new Error(message);
  }

  const data = (await res.json()) as unknown;
  if (!Array.isArray(data)) {
    throw new Error('Invalid lotteries response');
  }

  return data as Lottery[];
}

import type { LotteryFormValues } from '../components/AddLottaryModal';

export async function createLottery(values: LotteryFormValues): Promise<void> {
  const baseUrl = import.meta.env.VITE_API_URL;
  const url = `${String(baseUrl).replace(/\/$/, '')}/lotteries`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'simple',
      name: values.name,
      prize: values.prize,
    }),
  });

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
}

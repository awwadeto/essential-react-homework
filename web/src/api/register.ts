export async function register(params: {
  name: string;
  lotteryId: string;
}): Promise<void> {
  const baseUrl = import.meta.env.VITE_API_URL;
  const url = `${String(baseUrl).replace(/\/$/, '')}/register`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lotteryId: params.lotteryId,
      name: params.name,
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

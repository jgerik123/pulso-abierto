
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCryptoPrices } from './cryptoService';

describe('cryptoService', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 90000 },
          ethereum: { usd: 3000 },
          solana: { usd: 150 },
        }),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('obtiene correctamente las cotizaciones', async () => {
    const assets = await fetchCryptoPrices();

    expect(assets).toHaveLength(3);
    expect(assets[0]).toEqual({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 90000,
    });
  });

  it('devuelve un error cuando la respuesta HTTP falla', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(fetchCryptoPrices()).rejects.toThrow(
      'Error al consultar CoinGecko: 500',
    );
  });

  it('devuelve una lista vacía cuando faltan cotizaciones', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 90000 },
        }),
      }),
    );

    await expect(fetchCryptoPrices()).resolves.toEqual([]);
  });
});

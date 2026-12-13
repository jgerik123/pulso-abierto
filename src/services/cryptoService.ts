
import type { CryptoAsset, CryptoResponse } from '../types/crypto';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

export async function fetchCryptoPrices(): Promise<CryptoAsset[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error al consultar CoinGecko: ${response.status}`);
  }

  const data: Partial<CryptoResponse> = await response.json();

  if (!data.bitcoin || !data.ethereum || !data.solana) {
    return [];
  }

  return [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: data.bitcoin.usd,
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      price: data.ethereum.usd,
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      price: data.solana.usd,
    },
  ];
}

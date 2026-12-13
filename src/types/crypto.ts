
export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

export interface CryptoPrice {
  usd: number;
}

export interface CryptoResponse {
  bitcoin: CryptoPrice;
  ethereum: CryptoPrice;
  solana: CryptoPrice;
}

export type CryptoStatusType =
  | 'initial'
  | 'loading'
  | 'success'
  | 'empty'
  | 'error';

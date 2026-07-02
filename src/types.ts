export interface WalletState {
  status: 'disconnected' | 'connecting' | 'connected';
  address: string | null;
  balanceEth: number;
  balancePolonia: number;
  provider: string | null;
}

export interface NFTItem {
  id: string;
  name: string;
  edition: string;
  rarity: 'Legendary' | 'Epic' | 'Rare' | 'Common';
  priceEth: number;
  pricePolonia: number;
  image: string;
  description: string;
  mintedCount: number;
  totalLimit: number;
  attributes: {
    trait_type: string;
    value: string;
  }[];
}

export type ActiveModal = 
  | 'none' 
  | 'wallet' 
  | 'watch_film' 
  | 'nfts' 
  | 'discord' 
  | 'token_utility' 
  | 'our_story'
  | 'contact';

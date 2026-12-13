
import type { CryptoAsset } from '../types/crypto';
import CryptoCard from './CryptoCard';

interface CryptoListProps {
  assets: CryptoAsset[];
  selectedAssetId: string | null;
  onSelectAsset: (assetId: string) => void;
}

function CryptoList({
  assets,
  selectedAssetId,
  onSelectAsset,
}: CryptoListProps) {
  return (
    <div className="crypto-grid">
      {assets.map((asset) => (
        <CryptoCard
          key={asset.id}
          asset={asset}
          isSelected={selectedAssetId === asset.id}
          onSelect={() => onSelectAsset(asset.id)}
        />
      ))}
    </div>
  );
}

export default CryptoList;

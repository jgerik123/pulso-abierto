
import type { CryptoAsset } from '../types/crypto';
import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/favoritesStore';
import { formatUsdPrice } from '../utils/formatUsdPrice';

interface CryptoCardProps {
  asset: CryptoAsset;
  isSelected: boolean;
  onSelect: () => void;
}

function CryptoCard({
  asset,
  isSelected,
  onSelect,
}: CryptoCardProps) {
  const isFavorite = useFavoritesStore(
    (state) => state.favoriteIds.includes(asset.id),
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  );

  const formattedPrice = formatUsdPrice(asset.price);

  return (
    <article
      className={`crypto-card ${isSelected ? 'crypto-card-selected' : ''}`}
    >
      <div className="crypto-card-header">
        <div>
          <h3>{asset.name}</h3>
          <span className="crypto-symbol">{asset.symbol}</span>
        </div>

        <span className="crypto-icon" aria-hidden="true">
          {asset.symbol[0]}
        </span>
      </div>

      <p className="crypto-price">{formattedPrice}</p>

      <p className="crypto-description">
        Precio actual en dólares
      </p>

      <button
        type="button"
        className="refresh-button"
        onClick={onSelect}
        aria-pressed={isSelected}
      >
        {isSelected ? 'Quitar selección' : 'Seleccionar'}
      </button>

      <button
        type="button"
        className="refresh-button"
        onClick={() => toggleFavorite(asset.id)}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Quitar ${asset.name} de favoritos`
            : `Agregar ${asset.name} a favoritos`
        }
      >
        {isFavorite ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
      </button>

      <Link to={`/criptomonedas/${asset.id}`} className="crypto-link">
        Ver detalles →
      </Link>
    </article>
  );
}

export default CryptoCard;

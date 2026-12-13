
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCryptoPrices } from '../services/cryptoService';
import { useFavoritesStore } from '../store/favoritesStore';
import { formatUsdPrice } from '../utils/formatUsdPrice';
import type { CryptoAsset } from '../types/crypto';

function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [asset, setAsset] = useState<CryptoAsset | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isFavorite = useFavoritesStore(
    (state) => state.favoriteIds.includes(id ?? ''),
  );

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  );

  useEffect(() => {
    let isActive = true;

    async function loadAsset() {
      setLoading(true);
      setError(false);
      setAsset(null);

      try {
        const assets = await fetchCryptoPrices();

        if (!isActive) return;

        const foundAsset = assets.find((item) => item.id === id);

        setAsset(foundAsset ?? null);
      } catch {
        if (!isActive) return;
        setError(true);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    void loadAsset();

    return () => {
      isActive = false;
    };
  }, [id]);

  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">DETALLE DEL ACTIVO</p>
        <h1>Información de criptomoneda</h1>

        {loading && (
          <p className="status" role="status">
            Cargando información...
          </p>
        )}

        {error && (
          <p className="status" role="alert">
            No pudimos obtener la información. Intentá nuevamente más tarde.
          </p>
        )}

        {!loading && !error && asset && (
          <article className="crypto-card">
            <h2>{asset.name}</h2>
            <p className="crypto-symbol">{asset.symbol}</p>

            <p className="crypto-price">
              {formatUsdPrice(asset.price)}
            </p>

            <p className="crypto-description">
              Precio actual en dólares estadounidenses.
            </p>

            <button
              type="button"
              className="refresh-button"
              onClick={() => toggleFavorite(asset.id)}
              aria-pressed={isFavorite}
            >
              {isFavorite
                ? '★ Quitar de favoritos'
                : '☆ Agregar a favoritos'}
            </button>
          </article>
        )}

        {!loading && !error && !asset && (
          <p className="status" role="alert">
            No encontramos la criptomoneda solicitada.
          </p>
        )}

        <Link to="/" className="crypto-link">
          ← Volver al mercado
        </Link>
      </section>
    </main>
  );
}

export default CryptoDetailPage;

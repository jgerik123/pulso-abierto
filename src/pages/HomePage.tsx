
import { useEffect, useMemo, useState } from 'react';
import CryptoList from '../components/CryptoList';
import CryptoSearch from '../components/CryptoSearch';
import CryptoStatus from '../components/CryptoStatus';
import { fetchCryptoPrices } from '../services/cryptoService';
import { useFavoritesStore } from '../store/favoritesStore';
import type { CryptoAsset, CryptoStatusType } from '../types/crypto';

function HomePage() {
  const [assets, setAssets] = useState<CryptoAsset[]>([]);
  const [status, setStatus] = useState<CryptoStatusType>('initial');
  const [errorMessage, setErrorMessage] = useState('');
  const [search, setSearch] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState('all');
  const [retryCount, setRetryCount] = useState(0);
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  // Estado derivado: cantidad de favoritos almacenados en Zustand.
  const favoriteCount = useFavoritesStore(
    (state) => state.favoriteIds.length,
  );

  useEffect(() => {
    let isActive = true;

    async function loadPrices() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const data = await fetchCryptoPrices();

        if (!isActive) return;

        setAssets(data);
        setStatus(data.length > 0 ? 'success' : 'empty');
      } catch (error) {
        if (!isActive) return;

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'No pudimos obtener las cotizaciones.',
        );
        setStatus('error');
      }
    }

    void loadPrices();

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const normalizedSearch = search.trim().toLowerCase();

      const matchesSearch =
        asset.name.toLowerCase().includes(normalizedSearch) ||
        asset.symbol.toLowerCase().includes(normalizedSearch);

      const matchesSymbol =
        selectedSymbol === 'all' || asset.symbol === selectedSymbol;

      return matchesSearch && matchesSymbol;
    });
  }, [assets, search, selectedSymbol]);

  function handleRetry() {
    setRetryCount((previousCount) => previousCount + 1);
  }

  function handleSelectAsset(assetId: string) {
    setSelectedAssetId((previousId) =>
      previousId === assetId ? null : assetId,
    );
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <a className="logo" href="/" aria-label="Pulso Abierto - Inicio">
            <span className="logo-icon" aria-hidden="true">◈</span>
            <span>Pulso Abierto</span>
          </a>
          <span className="header-label">MERCADOS EN VIVO</span>
        </div>
      </header>

      <main className="container">
        <section className="hero" aria-labelledby="page-title">
          <p className="eyebrow">MERCADO CRIPTO</p>
          <h1 id="page-title">
            El pulso del mercado,
            <br />
            en un solo lugar.
          </h1>
          <p className="hero-description">
            Consultá las cotizaciones de las principales criptomonedas
            en dólares estadounidenses.
          </p>

          <button
            className="refresh-button"
            type="button"
            onClick={handleRetry}
            disabled={status === 'loading'}
          >
            Actualizar cotizaciones
          </button>
        </section>

        <section className="market" aria-labelledby="market-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SEGUIMIENTO</p>
              <h2 id="market-title">Principales activos</h2>
            </div>
            <span className="currency-label">USD · DÓLARES</span>
          </div>

          <p className="status" role="status">
            Favoritos: {favoriteCount}
          </p>

          <CryptoSearch
            search={search}
            selectedSymbol={selectedSymbol}
            onSearchChange={setSearch}
            onSymbolChange={setSelectedSymbol}
          />

          <CryptoStatus
            status={status}
            message={errorMessage}
            onRetry={handleRetry}
          />

          {status === 'success' && (
            <>
              <p className="status" role="status" aria-live="polite">
                {filteredAssets.length} resultados encontrados.
              </p>

              {selectedAssetId && (
                <p className="status" role="status">
                  Criptomoneda seleccionada:{' '}
                  {assets.find((asset) => asset.id === selectedAssetId)?.name}
                  {' · '}
                  <button
                    type="button"
                    onClick={() => setSelectedAssetId(null)}
                  >
                    Quitar selección
                  </button>
                </p>
              )}

              {filteredAssets.length > 0 ? (
                <CryptoList
                  assets={filteredAssets}
                  selectedAssetId={selectedAssetId}
                  onSelectAsset={handleSelectAsset}
                />
              ) : (
                <p className="status">
                  No hay criptomonedas que coincidan con la búsqueda.
                </p>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Pulso Abierto · Datos proporcionados por CoinGecko.</p>
          <p>Información de mercado con fines informativos.</p>
        </div>
      </footer>
    </>
  );
}

export default HomePage;

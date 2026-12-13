
import { useState } from 'react';
import type { FormEvent } from 'react';
import { z } from 'zod';

const searchSchema = z.object({
  search: z
    .string()
    .trim()
    .refine(
      (value) => value.length === 0 || value.length >= 2,
      'Ingresá al menos 2 caracteres o dejá el campo vacío.',
    ),
  selectedSymbol: z.enum(['all', 'BTC', 'ETH', 'SOL']),
});

interface CryptoSearchProps {
  search: string;
  selectedSymbol: string;
  onSearchChange: (value: string) => void;
  onSymbolChange: (value: string) => void;
}

function CryptoSearch({
  search,
  selectedSymbol,
  onSearchChange,
  onSymbolChange,
}: CryptoSearchProps) {
  const [draftSearch, setDraftSearch] = useState(search);
  const [draftSymbol, setDraftSymbol] = useState(selectedSymbol);

  const [errors, setErrors] = useState<{
    search?: string;
    selectedSymbol?: string;
  }>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = searchSchema.safeParse({
      search: draftSearch,
      selectedSymbol: draftSymbol,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        search: fieldErrors.search?.[0],
        selectedSymbol: fieldErrors.selectedSymbol?.[0],
      });

      return;
    }

    setErrors({});

    onSearchChange(result.data.search);
    onSymbolChange(result.data.selectedSymbol);
  }

  return (
    <form className="crypto-search" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="crypto-search">Buscar criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={draftSearch}
          onChange={(event) => {
            setDraftSearch(event.target.value);
            setErrors((previous) => ({
              ...previous,
              search: undefined,
            }));
          }}
          placeholder="Ejemplo: Bitcoin"
          aria-invalid={Boolean(errors.search)}
          aria-describedby={errors.search ? 'search-error' : undefined}
        />
        {errors.search && (
          <p id="search-error" role="alert">
            {errors.search}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="crypto-symbol">Filtrar por moneda</label>
        <select
          id="crypto-symbol"
          value={draftSymbol}
          onChange={(event) => {
            setDraftSymbol(event.target.value);
            setErrors((previous) => ({
              ...previous,
              selectedSymbol: undefined,
            }));
          }}
          aria-invalid={Boolean(errors.selectedSymbol)}
          aria-describedby={
            errors.selectedSymbol ? 'symbol-error' : undefined
          }
        >
          <option value="all">Todas las monedas</option>
          <option value="BTC">Bitcoin (BTC)</option>
          <option value="ETH">Ethereum (ETH)</option>
          <option value="SOL">Solana (SOL)</option>
        </select>
        {errors.selectedSymbol && (
          <p id="symbol-error" role="alert">
            {errors.selectedSymbol}
          </p>
        )}
      </div>

      <button type="submit" className="refresh-button">
        Aplicar búsqueda
      </button>
    </form>
  );
}

export default CryptoSearch;

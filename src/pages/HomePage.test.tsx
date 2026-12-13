
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { fetchCryptoPrices } from '../services/cryptoService';

vi.mock('../services/cryptoService', () => ({
  fetchCryptoPrices: vi.fn(),
}));

const mockedFetch = vi.mocked(fetchCryptoPrices);

const fakeAssets = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 90000,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3000,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 150,
  },
];

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('muestra las cotizaciones cuando la carga finaliza correctamente', async () => {
    mockedFetch.mockResolvedValue(fakeAssets);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByText('Consultando cotizaciones...'),
    ).toBeInTheDocument();

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('Ethereum')).toBeInTheDocument();
    expect(screen.getByText('Solana')).toBeInTheDocument();
  });

  it('muestra un estado vacío cuando no hay cotizaciones', async () => {
    mockedFetch.mockResolvedValue([]);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText('No hay cotizaciones disponibles.'),
    ).toBeInTheDocument();
  });

  it('muestra un error y permite reintentar', async () => {
    const user = userEvent.setup();

    mockedFetch
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(fakeAssets);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Error de conexión')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /intentar nuevamente/i }),
    );

    await waitFor(() => {
      expect(mockedFetch).toHaveBeenCalledTimes(2);
    });

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
  });
});

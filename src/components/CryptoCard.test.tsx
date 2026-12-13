import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CryptoCard from './CryptoCard';
import { useFavoritesStore } from '../store/favoritesStore';

describe('CryptoCard', () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  it('permite agregar y quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup();

    const asset = {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 90000,
    };

    render(
      <MemoryRouter>
        <CryptoCard
          asset={asset}
          isSelected={false}
          onSelect={() => {}}
        />
      </MemoryRouter>,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Agregar Bitcoin a favoritos',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Quitar Bitcoin de favoritos',
      }),
    ).toHaveAttribute('aria-pressed', 'true');

    await user.click(
      screen.getByRole('button', {
        name: 'Quitar Bitcoin de favoritos',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Agregar Bitcoin a favoritos',
      }),
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
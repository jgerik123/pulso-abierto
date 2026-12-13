
import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from './favoritesStore';

describe('favoritesStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  it('agrega una criptomoneda a favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');

    expect(useFavoritesStore.getState().favoriteIds).toContain('bitcoin');
  });

  it('quita una criptomoneda de favoritos', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    useFavoritesStore.getState().toggleFavorite('bitcoin');

    expect(useFavoritesStore.getState().favoriteIds).not.toContain('bitcoin');
  });
  it('persiste los favoritos en localStorage', () => {
  useFavoritesStore.getState().toggleFavorite('ethereum');

  const savedData = localStorage.getItem('pulso-abierto-favorites');

  expect(savedData).not.toBeNull();
  expect(savedData).toContain('ethereum');
});
});

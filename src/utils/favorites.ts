import type { FavoritePair } from "../types/currency";

export const updateFavorites = (
  favorites: FavoritePair[],
  baseCurrency: string,
  quoteCurrency: string,
): FavoritePair[] => {
  const exists = favorites.some(
    (favorite) =>
      favorite.baseCurrency === baseCurrency &&
      favorite.quoteCurrency === quoteCurrency,
  );

  return exists
    ? favorites.filter(
        (favorite) =>
          !(
            favorite.baseCurrency === baseCurrency &&
            favorite.quoteCurrency === quoteCurrency
          ),
      )
    : [...favorites, { baseCurrency, quoteCurrency }];
};
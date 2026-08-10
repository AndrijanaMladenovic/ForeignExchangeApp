import type { FavoritesViewProps } from "../../types/currency";
import FavoriteCard from "./FavoriteCard";

function FavoritesView({
  favorites,

  toggleFavorite,
}: FavoritesViewProps) {
  return favorites.length > 0 ? (
    <div className="compareContainer">
      <div className="flex justify-between">
        <h1 className="textPreset3 uppercase">Pinned pairs</h1>
        <span className="textPreset5 uppercase text-neutral-50">
          {favorites.length} favorites
        </span>
      </div>
      {favorites.map((item) => {
        return (
          <FavoriteCard
            key={`${item.baseCurrency}-${item.quoteCurrency}`}
            baseCurrency={item.baseCurrency}
            quoteCurrency={item.quoteCurrency}
            onRemove={() =>
              toggleFavorite(item.baseCurrency, item.quoteCurrency)
            }
          />
        );
      })}
    </div>
  ) : (
    <div className=" py-10">
      <h1 className="textPreset2 text-center pb-4">No pinned pairs yet</h1>
      <p className="textPreset4 text-center">
        Pin a pair to track its rate here.Tap the star icon on any conversion or
        comparison row.
      </p>
    </div>
  );
}

export default FavoritesView;

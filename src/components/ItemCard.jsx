// src/components/ItemCard.jsx
import { Link } from "react-router-dom";

export default function ItemCard({ item, favorites, cart }) {
  const isSoldOut = item.status === "soldout";

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (favorites.has(item.id)) {
      favorites.remove(item.id);
    } else {
      favorites.add(item.id);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    cart.add(item.id);
  };

  return (
    <div className={isSoldOut ? "item-card item-card--soldout" : "item-card"}>
      <Link to={`/items/${item.id}`} className="item-card__link">
        <div className="item-card__image">
          <img src={item.image} alt={item.name} />
          {isSoldOut && (
            <span className="item-card__badge">soldout</span>
          )}
        </div>
        <div className="item-card__content">
          <h3 className="item-card__name">{item.name}</h3>
          <p className="item-card__price">¥{item.price.toLocaleString()}</p>
        </div>
      </Link>

      <div className="item-card__meta">
        <div className="item-card__actions">
          <button
            type="button"
            className={
              favorites.has(item.id) ? "item-card__fav is-active" : "item-card__fav"
            }
            onClick={handleFavorite}
            aria-label="お気に入り"
          >
            ♡
          </button>
          <button
            type="button"
            className="item-card__cart"
            onClick={handleAddToCart}
            disabled={isSoldOut}
          >
            カートに入れる
          </button>
        </div>
      </div>
    </div>
  );
}

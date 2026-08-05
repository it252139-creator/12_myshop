import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

export default function ItemDetail({ cart }) {
  // URLパラメータを取得
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!item || item.status === "soldout") return;
    for (let i = 0; i < quantity; i += 1) {
      cart.add(item.id);
    }
  };

  useEffect(() => {
  getDocs(collection(db, "items")).then((snapshot) => {
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    const found = data.find((i) => i.id === id);
    setItem(found ?? null);
    setLoading(false);
  });
}, [id]);

  if (loading) {
    return <p className="loading">読み込み中...</p>;
  }

  // アイテムが見つからなかった場合
  if (!item) {
    return (
      <div className="item-detail item-detail--notfound">
        <p>アイテムが見つかりません。</p>
        <Link to="/" className="item-detail__back">
          ← 一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="item-detail">
      <Link to="/" className="item-detail__back">
        ← 一覧へ戻る
      </Link>
      <div className="item-detail__image">
        <img src={item.image} alt={item.name} />
        {item.status === 'soldout' && <span className="item-detail__badge">soldout</span>}
      </div>
      <div className="item-detail__body">
        <p className="item-detail__category">{item.category}</p>
        <h2 className="item-detail__name">{item.name}</h2>
        <p className="item-detail__price">¥{item.price.toLocaleString()}</p>
        <p className="item-detail__description">{item.description}</p>
        <div className="item-detail__actions">

          <button
            type="button"
            className="item-detail__cart"
            onClick={handleAddToCart}
            disabled={item.status === "soldout"}
          >
            {item.status === "soldout" ? "売り切れ" : "カートに追加"}
          </button>
          <div className="item-detail__quantity">
            <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
            <span>{quantity}</span>
            <button type="button" onClick={() => setQuantity((q) => q + 1)}>＋</button>
          </div>
        </div>
        <dl className="item-detail__specs">
          <div className="item-detail__spec">
            <dt>品番</dt>
            <dd>{item.code}</dd>
          </div>
          <div className="item-detail__spec">
            <dt>カラー</dt>
            <dd>{item.color}</dd>
          </div>
          <div className="item-detail__spec">
            <dt>サイズ</dt>
            <dd>{item.size}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

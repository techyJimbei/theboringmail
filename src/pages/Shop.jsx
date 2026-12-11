import { editions, orders } from "../content";
import { useCart, MAX_QTY } from "../cart";

function Product({ p, index }) {
  const { qtyOf, add } = useCart();
  const qty = qtyOf(p.id);
  return (
    <li className="product" data-tone={index % 4}>
      <img src={p.image} alt={p.name} />
      <div className="product-body">
        {p.tier && <span className="tier-pill">{p.tier}</span>}
        <h2>{p.name}</h2>
        <p className="hand">{p.month} {p.year}</p>
        <p className="product-inside">Inside: {p.inside.join(", ")}.</p>
        <p className="price">₹{p.price}</p>
        <div className="product-actions">
          <button
            type="button"
            className="btn btn-red"
            onClick={() => add(p.id)}
            disabled={p.soldOut || qty >= MAX_QTY}
          >
            {p.soldOut ? "Sold out" : "Add to cart"}
          </button>
          <span className="cart-status" role="status">
            {qty > 0 && <a href="#cart">{qty} in cart. View cart</a>}
          </span>
        </div>
      </div>
    </li>
  );
}

export default function Shop() {
  return (
    <section className="section page shop">
      <header className="section-head">
        <h1>The shop</h1>
        <p>Every price includes postage within India. {orders.windowNote}</p>
      </header>
      <ul className="products">
        {editions.map((p, i) => (
          <Product key={p.id} p={p} index={i} />
        ))}
      </ul>
    </section>
  );
}
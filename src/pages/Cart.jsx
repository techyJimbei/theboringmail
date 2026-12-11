import { useCart, label, MAX_QTY } from "../cart";

export default function Cart() {
  const { lines, total, setQty } = useCart();

  if (!lines.length)
    return (
      <section className="section page empty">
        <h1>Your cart is empty</h1>
        <p>Pick an edition and it will wait for you here.</p>
        <a className="btn btn-red" href="#shop">
          Visit the shop
        </a>
      </section>
    );

  return (
    <section className="section page narrow">
      <h1>Your cart</h1>
      <ul className="lines">
        {lines.map((l) => (
          <li key={l.id}>
            <img src={l.image} alt="" />
            <div>
              <h2>{label(l)}</h2>
              <p>₹{l.price} each</p>
              <button type="button" className="link" onClick={() => setQty(l.id, 0)}>
                Remove
              </button>
            </div>
            <div className="qty">
              <button type="button" aria-label={`One less ${label(l)}`} onClick={() => setQty(l.id, l.qty - 1)}>
                −
              </button>
              <span>{l.qty}</span>
              <button type="button" aria-label={`One more ${label(l)}`} onClick={() => setQty(l.id, l.qty + 1)} disabled={l.qty >= MAX_QTY}>
                +
              </button>
            </div>
            <strong>₹{l.price * l.qty}</strong>
          </li>
        ))}
      </ul>
      <div className="total">
        <span>Total, postage included</span>
        <strong>₹{total}</strong>
      </div>
      <div className="cart-actions">
        <a className="btn" href="#shop">
          Keep looking
        </a>
        <a className="btn btn-red" href="#checkout">
          Pay ₹{total}
        </a>
      </div>
    </section>
  );
}

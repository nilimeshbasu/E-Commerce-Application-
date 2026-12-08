import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearLatestOrder,
  placeOrderAsync,
  selectOrders,
} from "./store/ordersSlice";
import {
  clearRedirectAfterLogin,
  loginSuccess,
  logout,
  selectAuth,
  setRedirectAfterLogin,
} from "./store/authSlice";
import {
  addToCart,
  applyPromoCode,
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartSummary,
  selectPromoCode,
  updateQuantity,
} from "./store/cartSlice";
import {
  fetchProducts,
  getFallbackArt,
  resetFilters,
  selectActiveProductDetail,
  selectCategories,
  selectFilteredProducts,
  selectProductsMeta,
  setSearchQuery,
  setSelectedCategory,
  setSelectedProductId,
  setSortBy,
} from "./store/productsSlice";

export default function App() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);
  const activeProduct = useSelector(selectActiveProductDetail);
  const { status, error, searchQuery, selectedCategory, sortBy } =
    useSelector(selectProductsMeta);

  const cartItems = useSelector(selectCartItems);
  const promoCode = useSelector(selectPromoCode);
  const cartSummary = useSelector(selectCartSummary);

  const auth = useSelector(selectAuth);
  const ordersState = useSelector(selectOrders);

  const [view, setView] = useState("catalog");
  const [promoInput, setPromoInput] = useState(promoCode);
  const [loginName, setLoginName] = useState("Nilimesh Basu");
  const [loginEmail, setLoginEmail] = useState("nilimeshbasu000@gmail.com");
  const [shippingAddress, setShippingAddress] = useState(
    "Chekati, Chandpara, Gaighata, 743245"
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts({}));
    }
  }, [dispatch, status]);

  const handleOpenCheckout = () => {
    if (!auth.isAuthenticated) {
      dispatch(setRedirectAfterLogin("checkout"));
      setView("login");
      return;
    }
    setView("checkout");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    dispatch(loginSuccess({ name: loginName, email: loginEmail }));
    const nextView = auth.redirectAfterLogin || "catalog";
    dispatch(clearRedirectAfterLogin());
    setView(nextView);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const actionResult = await dispatch(
      placeOrderAsync({
        customer: auth.user,
        shippingAddress,
        items: cartItems,
        summary: cartSummary,
      })
    );
    if (placeOrderAsync.fulfilled.match(actionResult)) {
      dispatch(clearCart());
      setPromoInput("");
      setView("orders");
    }
  };

  return (
    <div className="store-shell">
      <header className="glass-panel store-header">
        <div>
          <h1 className="brand-title">NeonCart — Redux Store</h1>
          <p className="brand-sub">
            Fake Store API · EntityAdapter · Memoized Selectors · Persistent Cart
          </p>
        </div>

        <nav className="nav-group">
          <button
            className={`btn ${view === "catalog" ? "btn-primary" : ""}`}
            onClick={() => setView("catalog")}
          >
            Products ({products.length})
          </button>
          <button
            className={`btn ${view === "checkout" ? "btn-primary" : ""}`}
            onClick={handleOpenCheckout}
          >
            Cart & Checkout ({cartSummary.itemCount})
          </button>
          <button
            className={`btn ${view === "orders" ? "btn-primary" : ""}`}
            onClick={() => setView("orders")}
          >
            Orders ({ordersState.history.length})
          </button>

          {auth.isAuthenticated ? (
            <>
              <span
                style={{
                  fontSize: "0.88rem",
                  color: "#38bdf8",
                  fontWeight: 600,
                }}
              >
                {auth.user?.name}
              </span>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  dispatch(logout());
                  if (view === "checkout") setView("catalog");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <button className="btn" onClick={() => setView("login")}>
              Login
            </button>
          )}
        </nav>
      </header>

      {ordersState.latestOrder && (
        <div className="banner-confirm">
          <div>
            <strong>Order Confirmed:</strong> #{ordersState.latestOrder.id} · Total{" "}
            <strong>${ordersState.latestOrder.summary.total.toFixed(2)}</strong>
          </div>
          <button className="btn" onClick={() => dispatch(clearLatestOrder())}>
            Dismiss
          </button>
        </div>
      )}

      {view === "login" && (
        <section
          className="glass-panel"
          style={{ maxWidth: 440, margin: "24px auto", padding: 24 }}
        >
          <h2 style={{ marginTop: 0 }}>Simulated Session Login</h2>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            Sign in to unlock protected checkout and save your order history.
          </p>
          <form onSubmit={handleLoginSubmit} style={{ display: "grid", gap: 14 }}>
            <label style={{ display: "grid", gap: 6, fontSize: "0.9rem" }}>
              Full Name
              <input
                type="text"
                className="control"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                required
              />
            </label>
            <label style={{ display: "grid", gap: 6, fontSize: "0.9rem" }}>
              Email
              <input
                type="email"
                className="control"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </label>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: 11 }}
            >
              Continue to Store
            </button>
          </form>
        </section>
      )}

      {view === "checkout" && (
        <section className="checkout-grid">
          <div className="glass-panel" style={{ padding: 20 }}>
            <h2 style={{ marginTop: 0 }}>Shopping Cart</h2>
            {cartItems.length === 0 ? (
              <p style={{ color: "#94a3b8" }}>
                Your cart is empty. Add products from the catalog.
              </p>
            ) : (
              cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
                    padding: "12px 0",
                    gap: 12,
                  }}
                >
                  <div>
                    <strong>{product.title}</strong>
                    <div style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                      ${product.price.toFixed(2)} each
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <button
                      className="btn"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            productId: product.id,
                            quantity: quantity - 1,
                          })
                        )
                      }
                    >
                      -
                    </button>
                    <span style={{ minWidth: 24, textAlign: "center" }}>
                      {quantity}
                    </span>
                    <button
                      className="btn"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            productId: product.id,
                            quantity: quantity + 1,
                          })
                        )
                      }
                    >
                      +
                    </button>
                    <button
                      className="btn"
                      onClick={() => dispatch(removeFromCart(product.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <aside
            className="glass-panel"
            style={{ padding: 20, height: "fit-content" }}
          >
            <h3 style={{ marginTop: 0 }}>Pricing Breakdown</h3>
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              <input
                type="text"
                className="control"
                placeholder="Promo (try SAVE15)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                className="btn"
                onClick={() => dispatch(applyPromoCode(promoInput))}
              >
                Apply
              </button>
            </div>
            <p style={{ margin: "6px 0" }}>
              Subtotal: <strong>${cartSummary.subtotal.toFixed(2)}</strong>
            </p>
            <p style={{ margin: "6px 0", color: "#4ade80" }}>
              Discount: <strong>-${cartSummary.discount.toFixed(2)}</strong>
            </p>
            <p style={{ margin: "6px 0", color: "#94a3b8" }}>
              Tax (8%): <strong>${cartSummary.tax.toFixed(2)}</strong>
            </p>
            <hr style={{ borderColor: "rgba(148, 163, 184, 0.15)" }} />
            <p style={{ fontSize: "1.15rem", margin: "10px 0 16px" }}>
              <strong>Total: ${cartSummary.total.toFixed(2)}</strong>
            </p>

            {cartItems.length > 0 && (
              <form
                onSubmit={handlePlaceOrder}
                style={{ display: "grid", gap: 12 }}
              >
                <label style={{ display: "grid", gap: 6, fontSize: "0.88rem" }}>
                  Shipping Address
                  <input
                    type="text"
                    className="control"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={ordersState.status === "loading"}
                  style={{ padding: 11 }}
                >
                  {ordersState.status === "loading"
                    ? "Placing Order..."
                    : "Place Order"}
                </button>
              </form>
            )}
          </aside>
        </section>
      )}

      {view === "orders" && (
        <section className="glass-panel" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Order History</h2>
          {ordersState.history.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>No orders placed yet.</p>
          ) : (
            ordersState.history.map((ord) => (
              <div
                key={ord.id}
                style={{
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                  borderRadius: 12,
                  padding: 14,
                  marginBottom: 12,
                  background: "rgba(15, 23, 42, 0.6)",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <strong>Order #{ord.id}</strong>
                  <span style={{ color: "#4ade80", fontWeight: 600 }}>
                    {ord.status}
                  </span>
                </div>
                <small style={{ color: "#94a3b8" }}>{ord.createdAt}</small>
                <p style={{ margin: "8px 0 0" }}>
                  Items: {ord.summary.itemCount} · Total:{" "}
                  <strong>${ord.summary.total.toFixed(2)}</strong>
                </p>
              </div>
            ))
          )}
        </section>
      )}

      {view === "catalog" && (
        <section>
          <div className="glass-panel toolbar">
            <input
              type="search"
              className="control"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              style={{ minWidth: 220, flex: 1 }}
            />

            <select
              className="control"
              value={selectedCategory}
              onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </option>
              ))}
            </select>

            <select
              className="control"
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>

            <button className="btn" onClick={() => dispatch(resetFilters())}>
              Reset
            </button>
            <button
              className="btn"
              onClick={() => dispatch(fetchProducts({ simulateError: true }))}
            >
              Test Error
            </button>
            <button
              className="btn"
              onClick={() => dispatch(fetchProducts({}))}
            >
              Reload API
            </button>
          </div>

          {status === "loading" && (
            <p style={{ color: "#38bdf8" }}>
              Loading products from Fake Store API...
            </p>
          )}
          {status === "failed" && (
            <div className="banner-error">
              Error: {error}{" "}
              <button
                className="btn"
                style={{ marginLeft: 8 }}
                onClick={() => dispatch(fetchProducts({}))}
              >
                Retry
              </button>
            </div>
          )}

          {activeProduct && (
            <div
              className="glass-panel"
              style={{ padding: 20, marginBottom: 22 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  gap: 12,
                }}
              >
                <h3 style={{ margin: 0 }}>{activeProduct.title}</h3>
                <button
                  className="btn"
                  onClick={() => dispatch(setSelectedProductId(null))}
                >
                  Close
                </button>
              </div>
              <p style={{ color: "#cbd5e1", lineHeight: 1.5 }}>
                {activeProduct.description}
              </p>
              <p style={{ margin: "10px 0 14px" }}>
                <strong>Category:</strong> {activeProduct.category} ·{" "}
                <strong>Price:</strong> ${activeProduct.price.toFixed(2)} ·{" "}
                <strong>Rating:</strong> ★ {activeProduct.rating?.rate ?? "N/A"}
              </p>
              <button
                className="btn btn-primary"
                onClick={() => dispatch(addToCart(activeProduct))}
              >
                Add to Cart
              </button>
            </div>
          )}

          {status === "succeeded" && products.length === 0 ? (
            <div
              className="glass-panel"
              style={{ padding: 24, textAlign: "center" }}
            >
              No matching products found.
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <article key={product.id} className="product-card">
                  <div>
                    <div className="product-thumb-wrap">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="product-thumb"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getFallbackArt(product);
                        }}
                      />
                    </div>
                    <span className="category-pill">{product.category}</span>
                    <h4 className="product-title" title={product.title}>
                      {product.title}
                    </h4>
                    <div className="price-row">
                      <span className="price-tag">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="rating-tag">
                        ★ {product.rating?.rate ?? "4.2"}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                    <button
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                      onClick={() => dispatch(addToCart(product))}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="btn"
                      onClick={() => dispatch(setSelectedProductId(product.id))}
                    >
                      Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
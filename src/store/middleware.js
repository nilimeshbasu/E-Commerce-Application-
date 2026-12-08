export const analyticsMiddleware = (store) => (next) => (action) => {
  if (typeof action?.type === "string" && !action.type.startsWith("@@")) {
    console.info("[Redux Analytics]", action.type, {
      timestamp: new Date().toISOString(),
    });
  }

  const result = next(action);

  if (typeof window !== "undefined") {
    try {
      const state = store.getState();
      const persisted = {
        cart: state.cart,
        auth: {
          isAuthenticated: state.auth.isAuthenticated,
          user: state.auth.user,
          redirectAfterLogin: state.auth.redirectAfterLogin,
        },
        orders: state.orders,
      };
      window.localStorage.setItem(
        "cine_store_redux_state_v1",
        JSON.stringify(persisted)
      );
    } catch {
      // Ignore storage quota or restricted context errors
    }
  }

  return result;
};

export function loadPersistedState() {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.localStorage.getItem("cine_store_redux_state_v1");
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}
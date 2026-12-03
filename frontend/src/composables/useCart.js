import { ref, computed, watch } from "vue";
import { products } from "./useProducts.js";
import { showToast } from "./useToast.js";

export const MAX_QUANTITY = 20;
const STORAGE_KEY = "braci_cart";

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    const clean = {};
    for (const [id, quantity] of Object.entries(saved)) {
      if (Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY) {
        clean[id] = quantity;
      }
    }
    return clean;
  } catch {
    return {};
  }
};

export const cart = ref(loadCart());

watch(
  cart,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
    }
  },
  { deep: true },
);

export const cartItems = computed(() =>
  products.value.filter((product) => cart.value[product.id]),
);

export const cartCount = computed(() =>
  Object.values(cart.value).reduce((sum, quantity) => sum + quantity, 0),
);

export const subtotal = computed(() =>
  cartItems.value.reduce(
    (sum, product) => sum + product.price * cart.value[product.id],
    0,
  ),
);

export function addToCart(product) {
  if ((cart.value[product.id] || 0) >= MAX_QUANTITY) {
    showToast(`Massimo ${MAX_QUANTITY} porzioni per prodotto`);
    return;
  }
  cart.value[product.id] = (cart.value[product.id] || 0) + 1;
  showToast(`${product.name} aggiunto all'ordine`);
}

export function updateQuantity(id, delta) {
  const next = (cart.value[id] || 0) + delta;
  if (next > MAX_QUANTITY) {
    showToast(`Massimo ${MAX_QUANTITY} porzioni per prodotto`);
    return;
  }
  if (next <= 0) delete cart.value[id];
  else cart.value[id] = next;
}

export function clearCart() {
  cart.value = {};
}

export function pruneCart() {
  if (!products.value.length) return;
  const ids = new Set(products.value.map((product) => String(product.id)));
  for (const id of Object.keys(cart.value)) {
    if (!ids.has(id)) delete cart.value[id];
  }
}

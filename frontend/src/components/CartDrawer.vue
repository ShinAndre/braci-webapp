<script setup>
import { ref } from "vue";
import { BButton, BButtonGroup } from "bootstrap-vue-next";
import { isLoggedIn, clearSession } from "../session.js";
import { createOrder } from "../api/orders.js";
import {
  cart,
  cartItems,
  subtotal,
  updateQuantity,
  clearCart,
} from "../composables/useCart.js";
import { cartOpen, authOpen, isRegister } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";
import { formatPrice } from "../utils/format.js";

const checkoutLoading = ref(false);

const checkout = async () => {
  if (!isLoggedIn.value) {
    cartOpen.value = false;
    isRegister.value = false;
    authOpen.value = true;
    showToast("Accedi per completare l'ordine");
    return;
  }
  checkoutLoading.value = true;
  try {
    const items = cartItems.value.map((item) => ({
      productId: item.id,
      quantity: cart.value[item.id],
    }));
    const order = await createOrder(items);
    clearCart();
    cartOpen.value = false;
    showToast(
      `Ordine #${order.id} confermato: ${formatPrice(Number(order.total))}`,
    );
  } catch (err) {
    if (err.response?.status === 401) {
      clearSession();
      cartOpen.value = false;
      authOpen.value = true;
      showToast("Sessione scaduta: accedi di nuovo");
    } else if (err.response?.status === 400) {
      showToast("Ordine non valido: controlla il carrello");
    } else {
      showToast("Non è stato possibile inviare l'ordine, riprova");
    }
  } finally {
    checkoutLoading.value = false;
  }
};
</script>

<template>
  <div v-if="cartOpen" class="overlay-layer">
    <button
      class="overlay-backdrop"
      aria-label="Chiudi carrello"
      @click="cartOpen = false"
    ></button>
    <aside
      class="cart-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
    >
      <div
        class="cart-header w-100 d-flex justify-content-between align-items-center"
      >
        <div>
          <small>Il tuo ordine</small>
          <h2 id="cart-title">Carrello</h2>
        </div>
        <button type="button" class="close-button" @click="cartOpen = false">
          ×
        </button>
      </div>

      <div v-if="!cartItems.length" class="empty-cart">
        <div class="empty-cart__icon">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M6 8h12l1 13H5L6 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>
        </div>
        <h3>Qui è ancora vuoto</h3>
        <p>Aggiungi uno dei nostri burger e inizia il tuo ordine.</p>
        <BButton variant="link" @click="cartOpen = false"
          >Torna al menu</BButton
        >
      </div>
      <div v-else class="cart-list">
        <div
          v-for="item in cartItems"
          :key="item.id"
          class="cart-item d-flex gap-3"
        >
          <img :src="item.image" alt="" />
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between gap-2">
              <h3>{{ item.name }}</h3>
              <strong>{{ formatPrice(item.price * cart[item.id]) }}</strong>
            </div>
            <BButtonGroup size="sm" class="quantity-control">
              <BButton
                variant="outline-dark"
                @click="updateQuantity(item.id, -1)"
                >−</BButton
              >
              <span>{{ cart[item.id] }}</span>
              <BButton
                variant="outline-dark"
                @click="updateQuantity(item.id, 1)"
                >＋</BButton
              >
            </BButtonGroup>
          </div>
        </div>
      </div>
      <div v-if="cartItems.length" class="cart-summary">
        <div class="d-flex justify-content-between fw-bold">
          <span>Subtotale</span><span>{{ formatPrice(subtotal) }}</span>
        </div>
        <BButton
          class="checkout-button"
          :disabled="checkoutLoading"
          @click="checkout"
          >{{
            checkoutLoading
              ? "Invio in corso…"
              : isLoggedIn
                ? "Conferma ordine"
                : "Accedi per ordinare"
          }}</BButton
        >
      </div>
    </aside>
  </div>
</template>

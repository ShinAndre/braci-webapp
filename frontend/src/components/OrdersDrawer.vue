<script setup>
import { ref, watch } from "vue";
import { BButton } from "bootstrap-vue-next";
import { isLoggedIn, clearSession } from "../session.js";
import { getOrders } from "../api/orders.js";
import { ordersOpen, authOpen } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";
import { formatPrice, formatDate } from "../utils/format.js";

const orders = ref([]);
const ordersLoading = ref(false);
const ordersError = ref("");

const loadOrders = async () => {
  ordersLoading.value = true;
  ordersError.value = "";
  try {
    const data = await getOrders();
    orders.value = data.map((order) => ({
      ...order,
      tot: Number(order.tot),
      items: order.items.map((item) => ({
        ...item,
        unit_price: Number(item.unit_price),
      })),
    }));
  } catch (err) {
    if (err.response?.status === 401) {
      clearSession();
      ordersOpen.value = false;
      authOpen.value = true;
      showToast("Sessione scaduta: accedi di nuovo");
    } else {
      ordersError.value = "Impossibile caricare gli ordini, riprova più tardi";
    }
  } finally {
    ordersLoading.value = false;
  }
};

watch(ordersOpen, (open) => {
  if (open) loadOrders();
});

watch(isLoggedIn, (loggedIn) => {
  if (!loggedIn) {
    orders.value = [];
    ordersOpen.value = false;
  }
});
</script>

<template>
  <div v-if="ordersOpen" class="overlay-layer">
    <button
      class="overlay-backdrop"
      aria-label="Chiudi ordini"
      @click="ordersOpen = false"
    ></button>
    <aside
      class="cart-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-title"
    >
      <div
        class="cart-header w-100 d-flex justify-content-between align-items-center"
      >
        <div>
          <small>Il tuo storico</small>
          <h2 id="orders-title">I miei ordini</h2>
        </div>
        <button type="button" class="close-button" @click="ordersOpen = false">
          ×
        </button>
      </div>

      <p v-if="ordersLoading" class="text-center py-5">
        Caricamento degli ordini…
      </p>
      <div v-else-if="ordersError" class="alert alert-danger m-3">
        {{ ordersError }}
      </div>
      <div v-else-if="!orders.length" class="empty-cart">
        <h3>Nessun ordine</h3>
        <p>Quando ordinerai qualcosa lo troverai qui.</p>
        <BButton variant="link" @click="ordersOpen = false"
          >Torna al menu</BButton
        >
      </div>
      <div v-else class="cart-list">
        <div v-for="order in orders" :key="order.id" class="cart-item d-block">
          <div class="d-flex justify-content-between gap-2">
            <h3>Ordine #{{ order.id }}</h3>
            <strong>{{ formatPrice(order.tot) }}</strong>
          </div>
          <small class="d-block mb-2"
            >{{ formatDate(order.created_at) }} · {{ order.state }}</small
          >
          <ul class="list-unstyled mb-0">
            <li
              v-for="item in order.items"
              :key="item.product_id"
              class="d-flex justify-content-between gap-2"
            >
              <span>{{ item.quantity }} × {{ item.name }}</span>
              <span>{{ formatPrice(item.unit_price * item.quantity) }}</span>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  </div>
</template>

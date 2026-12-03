<script setup>
import { onMounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import HeroSection from "./components/HeroSection.vue";
import MenuSection from "./components/MenuSection.vue";
import ManifestoSection from "./components/ManifestoSection.vue";
import LocationsSection from "./components/LocationsSection.vue";
import AppFooter from "./components/AppFooter.vue";
import CartDrawer from "./components/CartDrawer.vue";
import OrdersDrawer from "./components/OrdersDrawer.vue";
import AuthModal from "./components/AuthModal.vue";
import InfoModal from "./components/InfoModal.vue";
import AppToast from "./components/AppToast.vue";
import { fetchMe } from "./api/auth.js";
import { saveSession, clearSession } from "./session.js";
import { loadProducts } from "./composables/useProducts.js";
import { pruneCart } from "./composables/useCart.js";

const checkSession = async () => {
  try {
    saveSession(await fetchMe());
  } catch {
    clearSession();
  }
};

onMounted(async () => {
  checkSession();
  await loadProducts();
  pruneCart();
});
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main>
      <HeroSection />
      <MenuSection />
      <ManifestoSection />
      <LocationsSection />
    </main>
    <AppFooter />
    <CartDrawer />
    <OrdersDrawer />
    <AuthModal />
    <InfoModal />
    <AppToast />
  </div>
</template>

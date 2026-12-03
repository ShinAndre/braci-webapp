<script setup>
import { ref } from "vue";
import { BButton, BCollapse } from "bootstrap-vue-next";
import { user, isLoggedIn, clearSession } from "../session.js";
import { logoutUser } from "../api/auth.js";
import { cartCount } from "../composables/useCart.js";
import { cartOpen, ordersOpen, authOpen } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";

const menuOpen = ref(false);

const handleLogout = async () => {
  try {
    await logoutUser();
    clearSession();
    showToast("Hai effettuato l'uscita");
  } catch {
    showToast("Non è stato possibile uscire, riprova");
  }
};
</script>

<template>
  <header class="site-header">
    <div class="container-fluid site-header__inner">
      <a href="#" class="brand" aria-label="Braci home">
        <span class="brand__mark">B</span
        ><span class="brand__name">BRACI</span>
      </a>

      <nav class="desktop-nav d-none d-lg-flex">
        <a href="#menu">Menu</a>
        <a href="#story">La nostra storia</a>
        <a href="#locations">I locali</a>
      </nav>

      <div class="d-flex align-items-center gap-2">
        <div
          v-if="isLoggedIn"
          class="d-none d-sm-flex align-items-center gap-2"
        >
          <span class="login-button">Ciao, {{ user.name }}</span>
          <BButton variant="link" class="login-button" @click="ordersOpen = true">
            I miei ordini
          </BButton>
          <BButton variant="link" class="login-button" @click="handleLogout">
            Esci
          </BButton>
        </div>
        <BButton
          v-else
          variant="link"
          class="login-button d-none d-sm-flex"
          @click="authOpen = true"
        >
          <svg class="icon" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
          Accedi
        </BButton>
        <BButton class="order-button" @click="cartOpen = true">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M6 8h12l1 13H5L6 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>
          <span class="d-none d-sm-inline">Ordine</span>
          <span v-if="cartCount" class="cart-count">{{ cartCount }}</span>
        </BButton>
        <BButton
          variant="link"
          class="mobile-menu-button d-lg-none"
          aria-label="Apri menu"
          @click="menuOpen = !menuOpen"
        >
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </BButton>
      </div>
    </div>
    <BCollapse v-model="menuOpen" class="mobile-nav d-lg-none">
      <nav class="container-fluid d-flex flex-column">
        <a href="#menu" @click="menuOpen = false">Menu</a>
        <a href="#story" @click="menuOpen = false">La nostra storia</a>
        <a href="#locations" @click="menuOpen = false">I locali</a>
        <template v-if="isLoggedIn">
          <span class="mt-2">Ciao, {{ user.name }}</span>
          <BButton
            variant="outline-dark"
            class="mt-2 text-start"
            @click="
              ordersOpen = true;
              menuOpen = false;
            "
            >I miei ordini</BButton
          >
          <BButton
            variant="outline-dark"
            class="mt-2 text-start"
            @click="
              handleLogout();
              menuOpen = false;
            "
            >Esci</BButton
          >
        </template>
        <BButton
          v-else
          variant="outline-dark"
          class="mt-2 text-start"
          @click="
            authOpen = true;
            menuOpen = false;
          "
          >Accedi o registrati</BButton
        >
      </nav>
    </BCollapse>
  </header>
</template>

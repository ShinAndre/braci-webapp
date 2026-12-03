<script setup>
import { ref, computed } from "vue";
import { BButton } from "bootstrap-vue-next";
import ProductCard from "./ProductCard.vue";
import { categories, products, loading, error } from "../composables/useProducts.js";
import { addToCart } from "../composables/useCart.js";

const activeCategory = ref("Tutti");

const visibleProducts = computed(() =>
  activeCategory.value === "Tutti"
    ? products.value
    : products.value.filter(
        (product) => product.category === activeCategory.value,
      ),
);
</script>

<template>
  <section id="menu" class="menu-section page-section">
      <div class="container-fluid">
        <div class="row align-items-end gy-4">
          <div class="col-md-8">
            <p class="eyebrow">Scegli il tuo panino.</p>
            <h2 class="section-title">I preferiti<br />della casa.</h2>
          </div>
          <div class="col-md-4">
            <p class="section-intro">
              Ricette essenziali, sapori decisi. Prepariamo tutto al momento,
              proprio davanti a te.
            </p>
          </div>
        </div>

        <div class="category-tabs d-flex gap-2">
          <BButton
            v-for="category in categories"
            :key="category"
            pill
            :variant="activeCategory === category ? 'dark' : 'outline-dark'"
            @click="activeCategory = category"
          >
            {{ category }}
          </BButton>
        </div>
        <p v-if="loading" class="text-center py-5">Caricamento del menu…</p>
        <div v-else-if="error" class="alert alert-danger text-center">
          {{ error }}
        </div>
        <div class="row g-4">
          <div
            v-for="product in visibleProducts"
            :key="product.id"
            class="col-md-6 col-lg-4"
          >
            <ProductCard :product="product" @add="addToCart" />
          </div>
        </div>
      </div>
    </section>
</template>

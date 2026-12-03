<script setup>
import { BButton } from "bootstrap-vue-next";
import { formatPrice } from "../utils/format.js";

defineProps({
  product: { type: Object, required: true },
});
defineEmits(["add"]);
</script>

<template>
  <article class="product-card h-100">
    <div class="product-card__media">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-card__body d-flex flex-column">
      <div class="d-flex align-items-start justify-content-between gap-3">
        <div>
          <h3>{{ product.name }}</h3>
          <p>{{ product.description }}</p>
        </div>
        <strong class="product-price">{{ formatPrice(product.price) }}</strong>
      </div>
      <BButton
        variant="outline-dark"
        pill
        class="add-button mt-auto"
        @click="$emit('add', product)"
      >
        <span>＋</span> Aggiungi
      </BButton>
    </div>
  </article>
</template>

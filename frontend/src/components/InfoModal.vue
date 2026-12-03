<script setup>
import { onMounted, onUnmounted } from "vue";
import MessageForm from "./MessageForm.vue";
import { infoPage } from "../composables/useUi.js";
import { products } from "../composables/useProducts.js";
import { pageTitles, legalPages } from "../content/pages.js";

const close = () => {
  infoPage.value = null;
};

const onKeydown = (event) => {
  if (event.key === "Escape" && infoPage.value) close();
};

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div v-if="infoPage" class="overlay-layer overlay-layer--center">
    <button
      class="overlay-backdrop"
      aria-label="Chiudi finestra"
      @click="close"
    ></button>
    <section
      class="auth-modal auth-modal__body info-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-title"
    >
      <button
        type="button"
        class="close-button auth-close"
        aria-label="Chiudi"
        @click="close"
      >
        ×
      </button>
      <p class="eyebrow">Informazioni</p>
      <h2 id="info-title">{{ pageTitles[infoPage] }}</h2>

      <template v-if="infoPage === 'allergeni'">
        <p class="info-intro">
          Elenco degli allergeni presenti nei nostri piatti. I dati sono
          dimostrativi: per intolleranze o allergie gravi scrivici dalla pagina
          Contatti prima di ordinare.
        </p>
        <table v-if="products.length" class="info-table">
          <thead>
            <tr>
              <th scope="col">Prodotto</th>
              <th scope="col">Allergeni</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <th scope="row">{{ product.name }}</th>
              <td>{{ product.allergens || "Nessun allergene dichiarato" }}</td>
            </tr>
          </tbody>
        </table>
        <p v-else class="info-intro">Il menu non è al momento disponibile.</p>
      </template>

      <template v-else-if="infoPage === 'lavora'">
        <p class="info-intro">
          Ti piace la brace e il lavoro di squadra? Raccontaci chi sei e cosa
          sai fare.
        </p>
        <MessageForm type="job" />
      </template>

      <template v-else-if="infoPage === 'contatti'">
        <p class="info-intro">
          Domande, suggerimenti o richieste sui tuoi dati? Scrivici e ti
          risponderemo all'indirizzo che indichi.
        </p>
        <MessageForm type="contact" />
      </template>

      <template v-else>
        <section
          v-for="section in legalPages[infoPage]"
          :key="section.heading"
          class="info-section"
        >
          <h3>{{ section.heading }}</h3>
          <p>{{ section.text }}</p>
        </section>
      </template>
    </section>
  </div>
</template>

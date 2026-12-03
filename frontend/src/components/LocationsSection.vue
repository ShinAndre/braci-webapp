<script setup>
import { ref } from "vue";
import { BButton, BFormInput, BInputGroup } from "bootstrap-vue-next";
import { searchLocations } from "../api/locations.js";

const query = ref("");
const results = ref(null);
const searchedFor = ref("");
const searching = ref(false);
const searchError = ref("");

const search = async () => {
  searching.value = true;
  searchError.value = "";
  try {
    searchedFor.value = query.value.trim();
    results.value = await searchLocations(searchedFor.value);
  } catch (err) {
    results.value = null;
    searchError.value =
      err.response?.status === 400
        ? "Inserisci al massimo 50 caratteri"
        : "Ricerca non disponibile, riprova più tardi";
  } finally {
    searching.value = false;
  }
};
</script>

<template>
  <section id="locations" class="locations page-section">
    <div class="container-fluid">
      <div class="location-card row g-0">
        <div class="col-lg-6 location-card__copy">
          <p class="eyebrow eyebrow--yellow">Vieni a trovarci</p>
          <h2>UN BRACI<br />VICINO A TE.</h2>
          <p>
            Cerca il locale più vicino, scopri gli orari e vieni a sentire il
            suono della piastra.
          </p>
          <form @submit.prevent="search">
            <label for="location-query" class="visually-hidden"
              >Città o CAP</label
            >
            <BInputGroup class="location-search">
              <BFormInput
                id="location-query"
                v-model="query"
                maxlength="50"
                autocomplete="postal-code"
                placeholder="Città o CAP (vuoto per vederli tutti)"
              />
              <BButton type="submit" :disabled="searching">{{
                searching ? "Cerco…" : "Cerca"
              }}</BButton>
            </BInputGroup>
          </form>

          <div class="location-feedback" aria-live="polite">
            <p v-if="searchError" class="location-message">{{ searchError }}</p>
            <p v-else-if="results && !results.length" class="location-message">
              Nessun locale trovato per «{{ searchedFor }}».
            </p>
            <ul v-else-if="results" class="location-results">
              <li v-for="location in results" :key="location.id">
                <strong>{{ location.name }}</strong>
                <span
                  >{{ location.address }}, {{ location.postal_code }}
                  {{ location.city }}</span
                >
                <span>{{ location.opening_hours }}</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="col-lg-6 location-card__image">
          <img
            src="https://images.unsplash.com/photo-1554919428-20d72fa44a99?auto=format&fit=crop&w=1200&q=85"
            alt="Interno di un locale Braci"
          />
        </div>
      </div>
    </div>
  </section>
</template>

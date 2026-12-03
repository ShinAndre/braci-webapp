<script setup>
import { ref } from "vue";
import { BButton, BFormInput, BInputGroup } from "bootstrap-vue-next";
import { subscribeNewsletter } from "../api/newsletter.js";
import { infoPage } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";

const email = ref("");
const loading = ref(false);
const formError = ref("");

const submit = async () => {
  loading.value = true;
  formError.value = "";
  try {
    await subscribeNewsletter(email.value);
    email.value = "";
    showToast("Iscrizione completata: grazie!");
  } catch (err) {
    const status = err.response?.status;
    formError.value =
      status === 400
        ? "Inserisci un indirizzo email valido"
        : status === 429
          ? "Troppe richieste, riprova più tardi"
          : "Servizio non raggiungibile, riprova più tardi";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <form @submit.prevent="submit">
    <label for="newsletter-email" class="visually-hidden">La tua email</label>
    <BInputGroup class="newsletter">
      <BFormInput
        id="newsletter-email"
        v-model="email"
        type="email"
        required
        maxlength="255"
        autocomplete="email"
        placeholder="La tua email"
      />
      <BButton
        type="submit"
        variant="link"
        aria-label="Iscriviti alla newsletter"
        :disabled="loading"
        >→</BButton
      >
    </BInputGroup>
    <small class="newsletter-note">
      Iscrivendoti accetti la
      <button type="button" class="text-link" @click="infoPage = 'privacy'">
        privacy</button
      >.
    </small>
    <small v-if="formError" class="newsletter-error d-block">{{
      formError
    }}</small>
  </form>
</template>

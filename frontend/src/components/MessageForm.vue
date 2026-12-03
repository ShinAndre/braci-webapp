<script setup>
import { ref } from "vue";
import { BButton, BForm, BFormInput, BFormTextarea } from "bootstrap-vue-next";
import { user } from "../session.js";
import { sendMessage } from "../api/messages.js";
import { infoPage } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";

const props = defineProps({
  type: { type: String, required: true },
});

const name = ref(user.value?.name ?? "");
const email = ref(user.value?.email ?? "");
const message = ref("");
const loading = ref(false);
const formError = ref("");

const submit = async () => {
  loading.value = true;
  formError.value = "";
  try {
    await sendMessage({
      type: props.type,
      name: name.value,
      email: email.value,
      message: message.value,
    });
    showToast(
      props.type === "job"
        ? "Candidatura inviata: ti risponderemo presto"
        : "Messaggio inviato: ti risponderemo presto",
    );
    infoPage.value = null;
  } catch (err) {
    const status = err.response?.status;
    formError.value =
      status === 400
        ? "Controlla i dati: il messaggio deve avere almeno 10 caratteri"
        : status === 429
          ? "Hai inviato troppi messaggi, riprova più tardi"
          : "Servizio non raggiungibile, riprova più tardi";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <BForm class="auth-form" @submit.prevent="submit">
    <div>
      <label for="message-name" class="form-label">Nome e cognome</label>
      <BFormInput
        id="message-name"
        v-model="name"
        required
        maxlength="255"
        autocomplete="name"
      />
    </div>
    <div>
      <label for="message-email" class="form-label">Email</label>
      <BFormInput
        id="message-email"
        v-model="email"
        type="email"
        required
        maxlength="255"
        autocomplete="email"
      />
    </div>
    <div>
      <label for="message-text" class="form-label">{{
        type === "job"
          ? "Presentati e racconta la tua esperienza"
          : "Il tuo messaggio"
      }}</label>
      <BFormTextarea
        id="message-text"
        v-model="message"
        required
        minlength="10"
        maxlength="2000"
        rows="5"
      />
    </div>
    <div v-if="formError" class="alert alert-danger py-2 mb-0">
      {{ formError }}
    </div>
    <BButton type="submit" class="auth-submit" :disabled="loading">{{
      loading ? "Invio in corso…" : type === "job" ? "Invia candidatura" : "Invia messaggio"
    }}</BButton>
  </BForm>
</template>

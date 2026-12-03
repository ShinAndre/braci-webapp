<script setup>
import { ref } from "vue";
import { BButton, BForm, BFormInput } from "bootstrap-vue-next";
import { saveSession } from "../session.js";
import { loginUser, registerUser } from "../api/auth.js";
import { authOpen, isRegister } from "../composables/useUi.js";
import { showToast } from "../composables/useToast.js";

const name = ref("");
const email = ref("");
const password = ref("");
const authError = ref("");
const authLoading = ref(false);

const authErrorMessage = (err) => {
  switch (err.response?.status) {
    case 409:
      return "Email già registrata";
    case 401:
      return "Email o password non corrette";
    case 429:
      return "Troppi tentativi, riprova tra qualche minuto";
    case 400:
      return "I dati non sono validi: controlla nome, email e password";
    default:
      return "Servizio non raggiungibile, riprova più tardi";
  }
};

const submitAuth = async () => {
  authError.value = "";
  authLoading.value = true;
  try {
    if (isRegister.value) {
      await registerUser({
        name: name.value,
        email: email.value,
        password: password.value,
      });
    }
    const data = await loginUser({
      email: email.value,
      password: password.value,
    });
    saveSession(data.user);
    authOpen.value = false;
    showToast(
      isRegister.value
        ? "Profilo creato: benvenuto in Braci!"
        : `Bentornato, ${data.user.name}!`,
    );
    name.value = "";
    email.value = "";
    password.value = "";
  } catch (err) {
    authError.value = authErrorMessage(err);
  } finally {
    authLoading.value = false;
  }
};
</script>

<template>
  <div v-if="authOpen" class="overlay-layer overlay-layer--center">
    <button
      class="overlay-backdrop"
      aria-label="Chiudi accesso"
      @click="authOpen = false"
    ></button>
    <section
      class="auth-modal auth-modal__body"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-title"
    >
      <button
        type="button"
        class="close-button auth-close"
        aria-label="Chiudi"
        @click="authOpen = false"
      >
        ×
      </button>
      <p class="eyebrow">Area personale</p>
      <h2 id="auth-title">{{ isRegister ? "Unisciti a Braci." : "Bentornato." }}</h2>
      <p class="auth-intro">
        {{
          isRegister
            ? "Crea il tuo profilo qui."
            : "Accedi per ordinare."
        }}
      </p>
      <BForm class="auth-form" @submit.prevent="submitAuth">
        <div v-if="isRegister">
          <label for="auth-name" class="visually-hidden">Nome e cognome</label>
          <BFormInput
            id="auth-name"
            v-model="name"
            required
            maxlength="255"
            autocomplete="name"
            placeholder="Nome e cognome"
          />
        </div>
        <div>
          <label for="auth-email" class="visually-hidden">Email</label>
          <BFormInput
            id="auth-email"
            v-model="email"
            required
            type="email"
            maxlength="255"
            autocomplete="email"
            placeholder="Email"
          />
        </div>
        <div>
          <label for="auth-password" class="visually-hidden">Password</label>
          <BFormInput
            id="auth-password"
            v-model="password"
            required
            type="password"
            :minlength="isRegister ? 12 : undefined"
            :autocomplete="isRegister ? 'new-password' : 'current-password'"
            placeholder="Password"
            :aria-describedby="isRegister ? 'auth-password-help' : undefined"
          />
        </div>
        <small
          v-if="isRegister"
          id="auth-password-help"
          class="d-block text-muted"
        >
        </small>
        <div v-if="authError" class="alert alert-danger py-2 mb-0">
          {{ authError }}
        </div>
        <BButton type="submit" class="auth-submit" :disabled="authLoading">{{
          authLoading
            ? "Attendere…"
            : isRegister
              ? "Crea il profilo"
              : "Accedi"
        }}</BButton>
      </BForm>
      <p class="auth-switch">
        {{
          isRegister ? "Hai già un profilo?" : "Non hai ancora un profilo?"
        }}
        <BButton
          variant="link"
          @click="
            isRegister = !isRegister;
            authError = '';
          "
          >{{ isRegister ? "Accedi" : "Registrati" }}</BButton
        >
      </p>
    </section>
  </div>
</template>

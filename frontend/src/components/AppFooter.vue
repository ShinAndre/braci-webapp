<script setup>
import NewsletterForm from "./NewsletterForm.vue";
import { infoPage } from "../composables/useUi.js";
</script>

<template>
  <footer class="site-footer">
    <div class="container-fluid">
      <div class="row gy-5 footer-main">
        <div class="col-md-6 col-lg-3">
          <div class="footer-brand">BRACI</div>
          <p>Smash burger italiano.<br /></p>
        </div>
        <div class="col-6 col-lg-2 offset-lg-1">
          <h3>Esplora</h3>
          <a href="#menu">Menu</a><a href="#story">Chi siamo</a
          ><a href="#locations">I locali</a>
        </div>
        <div class="col-6 col-lg-2">
          <h3>Informazioni</h3>
          <button type="button" class="footer-link" @click="infoPage = 'allergeni'">
            Allergeni</button
          ><button type="button" class="footer-link" @click="infoPage = 'lavora'">
            Lavora con noi</button
          ><button type="button" class="footer-link" @click="infoPage = 'contatti'">
            Contatti
          </button>
        </div>
        <div class="col-md-6 col-lg-4">
          <h3>Resta aggiornato</h3>
          <p>Novità croccanti, senza spam.</p>
          <NewsletterForm />
        </div>
      </div>
      <div
        class="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-3"
      >
        <span>© 2026 Braci S.r.l.</span>
        <div class="d-flex gap-4">
          <button type="button" class="footer-link" @click="infoPage = 'privacy'">
            Privacy</button
          ><button type="button" class="footer-link" @click="infoPage = 'cookie'">
            Cookie</button
          ><button type="button" class="footer-link" @click="infoPage = 'termini'">
            Termini
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

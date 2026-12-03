<template>
  <section class="hero">
    <img
      src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1800&q=90"
      alt="Burger Braci con ingredienti freschi"
      class="hero__image"
    />
    <div class="hero__overlay"></div>
    <div class="container-fluid hero__content">
      <div class="hero__copy">
        <h1>MORDI LA<br /><em>VOGLIA.</em></h1>
        <p>
          Smash burger, ingredienti italiani e quella crosticina che non si
          dimentica.
        </p>
        <div class="d-flex flex-column flex-sm-row gap-3 mt-4">
          <a href="#menu" class="brand-button brand-button--red">
            Scopri il menu
            <svg class="icon" viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
          <a href="#locations" class="brand-button brand-button--ghost">
            Trova il locale
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </a>
        </div>
        <div class="hero__features d-flex flex-wrap gap-4 gap-md-5">
          <span><i></i>Carne 100% italiana</span>
          <span><i></i>Pane sfornato ogni giorno</span>
        </div>
      </div>
    </div>
    <div class="smash-note d-none d-lg-block">
      <small>Novità</small><strong>SMASH NIGHT</strong
      ><span>Ogni giovedì</span>
    </div>
  </section>
</template>

<script setup>
import { toast } from "../composables/useToast.js";
</script>

<template>
  <Transition name="toast">
    <div v-if="toast" class="app-toast">
      <span>✓</span><strong>{{ toast }}</strong>
    </div>
  </Transition>
</template>

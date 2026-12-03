import { ref } from "vue";

export const toast = ref("");
let toastTimer;

export function showToast(message) {
  toast.value = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.value = ""), 2400);
}

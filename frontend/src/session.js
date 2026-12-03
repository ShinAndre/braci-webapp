import { ref, computed } from "vue";

export const user = ref(null);
export const isLoggedIn = computed(() => (user.value != null ? true : false));

export function saveSession(newUser) {
  user.value = newUser;
}

export function clearSession() {
  user.value = null;
}

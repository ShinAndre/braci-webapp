import { ref } from "vue";
import { getProducts } from "../api/products.js";

export const categories = ["Tutti", "Burger", "Chicken", "Contorni"];
export const products = ref([]);
export const loading = ref(true);
export const error = ref("");

export const loadProducts = async () => {
  try {
    const data = await getProducts();
    products.value = data.map((product) => ({
      ...product,
      price: Number(product.price),
      image: `/images/${product.img}`,
    }));
  } catch (err) {
    console.error(err);
    error.value = "Impossibile caricare il menu, riprova più tardi";
  } finally {
    loading.value = false;
  }
};

import http from "./http.js";

export const getProducts = async () => {
  const { data } = await http.get("/products");
  return data;
};

export const getProductsById = async (id) => {
  const { data } = await http.get(`/products/${id}`);
  return data;
};

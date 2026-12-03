import http from "./http.js";

export const createOrder = async (items) => {
  const { data } = await http.post("/orders", { items });
  return data;
};

export const getOrders = async () => {
  const { data } = await http.get("/orders");
  return data;
};

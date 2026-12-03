import http from "./http.js";

export const subscribeNewsletter = async (email) => {
  const { data } = await http.post("/newsletter", { email });
  return data;
};

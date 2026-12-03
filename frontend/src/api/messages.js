import http from "./http.js";

export const sendMessage = async (payload) => {
  const { data } = await http.post("/messages", payload);
  return data;
};

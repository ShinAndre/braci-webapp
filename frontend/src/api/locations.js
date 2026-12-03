import http from "./http.js";

export const searchLocations = async (q) => {
  const { data } = await http.get("/locations", { params: { q } });
  return data;
};

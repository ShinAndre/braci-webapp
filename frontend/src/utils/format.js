export const formatPrice = (price) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(
    price,
  );

export const formatDate = (value) =>
  new Intl.DateTimeFormat("it-IT", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

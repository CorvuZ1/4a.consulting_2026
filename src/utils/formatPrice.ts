export const formatPrice = (value: number) => {
  const str = value.toString();

  if (str.length >= 5) {
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  return str;
};

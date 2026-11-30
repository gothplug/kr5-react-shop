export const categories = {
  audio: 'Аудио',
  wearables: 'Носимые устройства',
  accessories: 'Аксессуары',
};

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function getProductImage(id, width) {
  return `${import.meta.env.BASE_URL}images/products/product-${id}-${width}.webp`;
}

export function filterProducts(products, { search, category, sort }) {
  const query = search.trim().toLowerCase();
  const result = products.filter((product) => (
    product.title.toLowerCase().includes(query)
    && (!category || product.category === category)
  ));

  if (sort === 'price-asc') {
    result.sort((first, second) => first.price - second.price);
  }

  if (sort === 'price-desc') {
    result.sort((first, second) => second.price - first.price);
  }

  return result;
}

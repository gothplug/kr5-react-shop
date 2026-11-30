const productsUrl = `${import.meta.env.BASE_URL}products.json`;

export async function getProducts(signal) {
  const response = await fetch(productsUrl, { signal });

  if (!response.ok) {
    throw new Error('Ошибка загрузки каталога');
  }

  const products = await response.json();
  if (!Array.isArray(products)) {
    throw new Error('Некорректные данные каталога');
  }

  return products;
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}

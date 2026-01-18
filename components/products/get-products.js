import { PRODUCTS } from '@/assets/products';

export const GET_PRODUCTS_BY_MATERIAL = (mat = '') => {
  if (mat === 'all' || mat === '') return PRODUCTS;

  return PRODUCTS.filter((p) => p.material === mat);
};

export const GET_PRODUCT_BY_SLUG = (slug = '') => {
  return PRODUCTS.find((p) => `${p.material}-${p.name}` === slug);
};

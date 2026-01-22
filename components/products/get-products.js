import { PRODUCTS, PRODUCTS_BY_CATEGORY } from '@/assets/products';

export const GET_PRODUCTS_BY_MATERIAL = (mat = '') => {
  if (mat === 'all' || mat === '') return PRODUCTS;

  return PRODUCTS.filter((p) => p.material === mat);
};

export const GET_PRODUCT_BY_SLUG = (slug = '') => {
  return PRODUCTS.find((p) => `${p.material}-${p.name}` === slug);
};

export const GET_PRODUCTS_BY_CATEGORY = (cat = '') => {
  // console.log(cat);
  if (cat === 'all' || cat === '') return PRODUCTS_BY_CATEGORY;

  return PRODUCTS_BY_CATEGORY.filter((p) => p.category === cat);
};

export const GET_PRODUCTS_BY_CATEGORY_SLUG = (slug = '') => {
  return PRODUCTS_BY_CATEGORY.find((p) => p.name === slug);
};

// src/utils/helpers.ts
export const getCategoryName = (slug: string): string => {
  const categoryNames: { [key: string]: string } = {
    dog: 'Dog Food',
    cat: 'Cat Food',
    rabbit: 'Rabbit Food',
    bird: 'Bird Food',
    pig: 'Pig Food',
    fish: 'Fish Food'
  };
  return categoryNames[slug] || '';
};

export const scrollToElement = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const calculateDiscount = (oldPrice: number, currentPrice: number): number => {
  return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
};
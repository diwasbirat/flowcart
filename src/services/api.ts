import { Product, Category, Testimonial, FAQ } from '../types';
import { mockProducts, mockCategories, mockTestimonials, mockFAQs } from '../data/mockData';

// Simulated latency to demonstrate skeleton loading layouts
const LATENCY = 600;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiService = {
  getProducts: async (): Promise<Product[]> => {
    await delay(LATENCY);
    return [...mockProducts];
  },

  getCategories: async (): Promise<Category[]> => {
    await delay(LATENCY - 100);
    return [...mockCategories];
  },

  getTestimonials: async (): Promise<Testimonial[]> => {
    await delay(LATENCY);
    return [...mockTestimonials];
  },

  getFAQs: async (): Promise<FAQ[]> => {
    await delay(LATENCY - 200);
    return [...mockFAQs];
  }
};

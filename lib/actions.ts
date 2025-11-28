// lib/actions.ts
'use server';

import { products, addProductToDb, CartItem } from './data';
import { revalidatePath } from 'next/cache';

// Mock in-memory cart storage (not persistent across server restarts/scale)
let currentCart: CartItem[] = [];

/**
 * Retrieves the current shopping cart contents.
 * @returns An array of CartItem objects.
 */
export async function getCart(): Promise<CartItem[]> {
  await new Promise(resolve => setTimeout(resolve, 50)); // Simulate delay
  return currentCart;
}

/**
 * Adds a product to the cart or updates its quantity. (FIXED: Returns Promise<void>)
 * @param formData - The form data submitted from the client.
 */
export async function addToCart(formData: FormData): Promise<void> {
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 50)); 
  
  const productId = Number(formData.get('productId'));

  if (isNaN(productId)) {
    console.error('Invalid product ID:', formData.get('productId'));
    return;
  }

  const product = products.find(p => p.id === productId);

  if (!product) {
    console.error(`Product with ID ${productId} not found.`);
    return;
  }

  const existingItemIndex = currentCart.findIndex(item => item.productId === productId);

  if (existingItemIndex > -1) {
    currentCart[existingItemIndex].quantity += 1;
  } else {
    const newItem: CartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    };
    currentCart.push(newItem);
  }

  revalidatePath('/'); // Revalidate the page to fetch the updated cart
  // No return value here to satisfy the form action contract.
}

/**
 * Removes a product from the cart. (FIXED: Returns Promise<void>)
 * @param productId - The ID of the product to remove.
 */
export async function removeFromCart(productId: number): Promise<void> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50)); 
  
  currentCart = currentCart.filter(item => item.productId !== productId);
  
  revalidatePath('/'); // Revalidate the page to fetch the updated cart
  // No return value here to satisfy the form action contract.
}

/**
 * Adds a new product to the list.
 * @param formData - The form data containing new product details.
 */
export async function addNewProduct(formData: FormData) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const name = formData.get('name')?.toString();
  const description = formData.get('description')?.toString();
  const price = Number(formData.get('price'));

  if (!name || !description || isNaN(price) || price <= 0) {
    console.error('Invalid product data for new product:', { name, description, price });
    return { success: false, message: 'Invalid product data. Please check all fields.' };
  }

  addProductToDb({ name, description, price });
  revalidatePath('/'); // Revalidate the page to show the new product
  return { success: true, message: `${name} added successfully!` };
}
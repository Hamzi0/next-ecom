// lib/data.ts
export type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
  };
  
  export type CartItem = {
    productId: number;
    name: string;
    price: number;
    quantity: number;
  };
  
  // Initial products
  export let products: Product[] = [
    { id: 1, name: 'Wireless Mouse', price: 29.99, description: 'Ergonomic, high-precision mouse.' },
    { id: 2, name: 'Mechanical Keyboard', price: 99.99, description: 'Tactile switches with RGB lighting.' },
    { id: 3, name: 'Webcam 4K', price: 75.50, description: 'Ultra HD clarity for video calls.' },
    { id: 4, name: 'Monitor Stand', price: 45.00, description: 'Adjustable height and tilt.' },
  ];
  
  let nextProductId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  
  /**
   * Adds a new product to our mock database.
   * @param productData - The product details to add.
   * @returns The newly added product with an assigned ID.
   */
  export function addProductToDb(productData: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      id: nextProductId++,
      ...productData,
    };
    products.push(newProduct);
    return newProduct;
  }
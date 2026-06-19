import type { product } from "../types/Products";
import type { Sale } from "../types/Sales";

export const getCategoria = (products: product[]): string[] => {
    return [...new Set(products.map((p) => p.categoria))];
};

export const getTotalStock = (products: product[]): number => {
    return products.reduce((acc, product) => acc + product.stock, 0);
};

export const getTotalSales = (sales: Sale[]): number => {
    return sales.reduce((acc, sale) => acc + sale.total, 0);
};

export const getTotalProducts = (products: product[]): number => {
    return products.length;
};

export const getproductsporcategoria = (products: product[], categoria: string): product[] => {
    return products.filter(product => product.categoria === categoria);
};
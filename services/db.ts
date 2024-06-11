// services/db.ts
import { openDB, type IDBPDatabase } from 'idb';

export type Item = {
    costItem: number;
    allDots: string[][];
    description: string;
    length: number | string;
    closureType: string;
    customized: boolean;
    id: number;
    image: string[];
    generatorImages?: string[];
};

let dbPromise: Promise<IDBPDatabase<any>>;

if (typeof window !== 'undefined') {
    dbPromise = openDB('shopping-cart-db', 1, {
        upgrade(db) {
            db.createObjectStore('cart', { keyPath: 'id' });
        },
    });
}

export const getCartItems = async (): Promise<Item[]> => {
    if (!dbPromise) return [];
    const db = await dbPromise;

    console.log(db.getAll('cart'))

    return db.getAll('cart');
};

export const addItemToCart = async (item: Item): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.put('cart', item);
};

export const removeItemFromCart = async (id: number): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.delete('cart', id);
};

export const clearCart = async (): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.clear('cart');
};

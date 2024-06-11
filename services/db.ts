import { openDB, type IDBPDatabase } from 'idb';

export type Item = {
    costItem: number;
    allDots: string[][];
    description: string;
    length: number | string;
    closureType: string;
    customized: boolean;
    productId: number; // This is the product ID, not the primary key
    image: string[];
    generatorImages?: string[];
};

let dbPromise: Promise<IDBPDatabase<any>>;

if (typeof window !== 'undefined') {
    dbPromise = openDB('shopping-cart-db', 2, { // Bump the version number to 2
        upgrade(db) {
            if (!db.objectStoreNames.contains('cart')) {
                const store = db.createObjectStore('cart', { keyPath: 'id', autoIncrement: true });
                store.createIndex('productId', 'productId', { unique: false }); // Index on product ID
            }
        },
    });
}

export const getCartItems = async (): Promise<Item[]> => {
    if (!dbPromise) return [];
    const db = await dbPromise;
    return db.getAll('cart');
};

export const addItemToCart = async (item: Item): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.add('cart', item); // 'add' generates a new key automatically
};

export const removeItemFromCart = async (productId: number): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');
    const index = store.index('productId');
    const cursor = await index.openCursor(IDBKeyRange.only(productId));
    if (cursor) {
        await cursor.delete();
    }
    await tx.done;
};

export const clearCart = async (): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.clear('cart');
};

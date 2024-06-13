import { openDB, type IDBPDatabase } from 'idb';

export type Item = {
    costItem: number;
    allDots: string[][];
    description: string;
    length: number | string;
    closureType: string;
    customized: boolean;
    id: number; // This is the product ID, not the primary key
    image: string[];
    itemCount: number;
    key?: number;
    generatorImages?: string[];
};

let dbPromise: Promise<IDBPDatabase<any>>;

if (typeof window !== 'undefined') {
    dbPromise = openDB('shopping-cart-db', 3, { // Bump the version number to 3
        upgrade(db) {
            if (!db.objectStoreNames.contains('cart')) {
                db.createObjectStore('cart', { keyPath: 'key', autoIncrement: true });
            }
        },
    });
}

export type ItemWithKey = Item & { key: number }; // Ein Typ, der sowohl das Item als auch den Primärschlüssel enthält

export const getCartItems = async (): Promise<ItemWithKey[]> => {
    if (!dbPromise) return [];
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readonly');
    const store = tx.objectStore('cart');
    const items: ItemWithKey[] = [];

    let cursor = await store.openCursor();
    while (cursor) {
        const itemWithKey = {
            ...cursor.value,
            key: cursor.primaryKey as number, // Der Primärschlüssel
        };
        items.push(itemWithKey);
        cursor = await cursor.continue();
    }

    await tx.done;
    return items;
};

export const addItemToCart = async (item: Item): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.add('cart', item); // 'add' generates a new key automatically
};

export const removeItemFromCart = async (key: number): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');
    await store.delete(key); // Löschen des Eintrags mit dem angegebenen Primärschlüssel
    await tx.done;
};

export const updateItemCount = async (key: number, count: number): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');
    const item = await store.get(key);
    if (item) {
        item.itemCount = count;
        await store.put(item);
    }
    await tx.done;
};

export const updateItemSize = async (key: number, newSize: string): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');
    const item = await store.get(key);
    if (item) {
        item.length = newSize;
        await store.put(item);
    }
    await tx.done;
};


export const clearCart = async (): Promise<void> => {
    if (!dbPromise) return;
    const db = await dbPromise;
    await db.clear('cart');
};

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
    itemCount: number;
    key?: number;
    generatorImages?: string[];
    inspirationAuthorId?: string | null;
};

let dbPromise: Promise<IDBPDatabase<any>> | undefined;

async function initDB() {
    dbPromise = openDB('shopping-cart-db', 3, {
        upgrade(db) {
            if (!db.objectStoreNames.contains('cart')) {
                db.createObjectStore('cart', { keyPath: 'key', autoIncrement: true });
            }
        },
    });
}

if (typeof window !== 'undefined') {
    initDB().catch((e) => {
        console.error('Failed to initialize IndexedDB:', e);
        dbPromise = undefined;
    });
}

export type ItemWithKey = Item & { key: number };

export const getCartItems = async (): Promise<ItemWithKey[]> => {
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return [];
    }
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readonly');
    const store = tx.objectStore('cart');
    const items: ItemWithKey[] = [];

    let cursor = await store.openCursor();
    while (cursor) {
        const itemWithKey = {
            ...cursor.value,
            key: cursor.primaryKey as number,
        };
        items.push(itemWithKey);
        cursor = await cursor.continue();
    }

    await tx.done;
    return items;
};

const generateRandomKey = (): number => {
    return Math.floor(Math.random() * 999999999) + 1;
};

export const addItemToCart = async (item: Item): Promise<void> => {
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return;
    }
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');

    if (!item.key) {
        let randomKey;
        let existingItem;
        do {
            randomKey = generateRandomKey();
            existingItem = await store.get(randomKey);
        } while (existingItem);
        item.key = randomKey;
    }

    const existingItem = await store.get(item.key);
    if (existingItem) {
        await store.put(item);
    } else {
        await store.add(item);
    }

    await tx.done;
};

export const removeItemFromCart = async (key: number): Promise<void> => {
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return;
    }
    const db = await dbPromise;
    const tx = db.transaction('cart', 'readwrite');
    const store = tx.objectStore('cart');
    await store.delete(key);
    await tx.done;
};

export const updateItemCount = async (key: number, count: number): Promise<void> => {
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return;
    }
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
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return;
    }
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
    if (!dbPromise) {
        await initDB();
        if (!dbPromise) return;
    }
    const db = await dbPromise;
    await db.clear('cart');
};

import { openDB, type DBSchema } from 'idb';

interface CatalogDB extends DBSchema {
    catalog: {
        key: string;
        value: any;
    };
}

let dbPromise: ReturnType<typeof openDB<CatalogDB>> | null = null;

// Only initialize IndexedDB on the client side
if (typeof window !== 'undefined') {
    dbPromise = openDB<CatalogDB>('LesFreresCatalogDB', 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains('catalog')) {
                db.createObjectStore('catalog');
            }
        },
    });
}

export const idbGet = async (key: string) => {
    if (!dbPromise) return null;
    try {
        const db = await dbPromise;
        return await db.get('catalog', key);
    } catch (e) {
        console.error(`IDB Get Error for ${key}:`, e);
        return null;
    }
};

export const idbSet = async (key: string, val: any) => {
    if (!dbPromise) return;
    try {
        const db = await dbPromise;
        await db.put('catalog', val, key);
    } catch (e) {
        console.error(`IDB Set Error for ${key}:`, e);
    }
};

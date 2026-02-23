import { defineStore } from 'pinia';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { idbGet, idbSet } from '~/utils/idb';

export type Bead = {
    length: number;
    special: string;
    name: string;
    image: string;
    imageEditor: string;
    cost: number;
    sizeX: number;
    sizeY: number;
    active: boolean;
    gruppe: string[];
    order: number;
    categories: string[];
};

export type BeadGroup = {
    name: string;
    image: string;
    beads: Bead[];
};

export type ProductDot = {
    cost: number | null;
    image: string | null;
    sizeY: number | null;
    sizeX: number | null;
    length: number | null;
};

export type ProductSize = {
    value: string | number;
    active: boolean;
};

export type Product = {
    name: string;
    id: number;
    image: string[];
    cost: number;
    saleCost: number;
    sale: boolean;
    closure: string | null;
    customize: boolean;
    description1: string | null;
    description2: string | null;
    descriptionheader: string | null;
    descriptionul1: string | null;
    descriptionul2: string | null;
    descriptionul3: string | null;
    descriptionul4: string | null;
    active: boolean;
    dots: ProductDot[];
    productCategories: string[];
    size: ProductSize[] | null;
};

export const useCatalogStore = defineStore('catalog', {
    state: () => ({
        products: [] as Product[],
        beads: [] as Bead[],
        beadGroups: [] as BeadGroup[],
        isLoading: false,
        isLoaded: false,
    }),
    actions: {
        async loadCatalog() {
            // Avoid fetching multiple times if already loading or loaded
            if (this.isLoaded || this.isLoading) return;
            this.isLoading = true;

            const nuxtApp = useNuxtApp();
            const db = nuxtApp.$firebaseFirestore as any;
            if (!db) {
                console.error("Firestore not initialized");
                this.isLoading = false;
                return;
            }

            try {
                // 1. Fetch remote version
                const versionDoc = await getDoc(doc(db, "config", "catalogVersion"));
                const remoteVersion = versionDoc.exists() ? versionDoc.data().version : null;

                // 2. Fetch local version (client-side only, as idb returns null on server)
                const cachedVersion = await idbGet('catalogVersion');

                // 3. Compare and load from cache if matching and not 0
                if (remoteVersion !== null && remoteVersion === cachedVersion && cachedVersion > 0) {
                    const cachedProducts = await idbGet('products');
                    const cachedBeads = await idbGet('beads');
                    const cachedBeadGroups = await idbGet('beadGroups');

                    if (cachedProducts && cachedBeads) {
                        this.products = cachedProducts;
                        this.beads = cachedBeads;
                        this.beadGroups = cachedBeadGroups || [];
                        this.isLoaded = true;
                        this.isLoading = false;
                        console.log(`📦 Catalog loaded from cache (version ${cachedVersion})`);
                        return;
                    }
                }

                // 4. Fetch from Firebase if cache miss or stale
                const productsSnap = await getDocs(collection(db, "products"));
                const products = productsSnap.docs.map(doc => doc.data() as Product);

                const beadsSnap = await getDocs(collection(db, "beads"));
                let beads = beadsSnap.docs.map(doc => doc.data() as Bead);

                // Sort beads by order
                beads.sort((a, b) => a.order - b.order);

                const groupsSnap = await getDocs(collection(db, "beadGroups"));
                const beadGroups = groupsSnap.docs.map(doc => doc.data() as BeadGroup);

                if (products.length > 0 || beads.length > 0) {
                    this.products = products;
                    this.beads = beads;
                    this.beadGroups = beadGroups;

                    // Save to cache
                    await idbSet('products', products);
                    await idbSet('beads', beads);
                    await idbSet('beadGroups', beadGroups);
                    if (remoteVersion !== null) {
                        await idbSet('catalogVersion', remoteVersion);
                    }
                    this.isLoaded = true;
                    console.log(`🔄 Catalog fetched from Firebase (version ${remoteVersion})`);
                }
            } catch (error) {
                console.error("Error loading catalog from Firebase:", error);

                // 5. Try cache even if network failed
                const cachedProducts = await idbGet('products');
                const cachedBeads = await idbGet('beads');
                if (cachedProducts && cachedBeads) {
                    this.products = cachedProducts;
                    this.beads = cachedBeads;
                    this.beadGroups = await idbGet('beadGroups') || [];
                    this.isLoaded = true;
                    console.log("📦 Catalog loaded from cache (offline fallback)");
                }
            } finally {
                this.isLoading = false;
            }
        },

        async forceRefresh() {
            this.isLoading = true;
            this.isLoaded = false;
            // Clear version to force fetch
            await idbSet('catalogVersion', 0);
            await this.loadCatalog();
        }
    }
});

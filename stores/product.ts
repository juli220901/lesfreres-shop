import { defineStore } from 'pinia';
import { useCatalogStore } from './catalog';
import productsData from '~/scripts/produkte.json';

// Store Definition
export const useProductStore = defineStore({
    id: 'productStore',
    state: () => ({
        activeProductCategories: ["StarEdition", "SmileyEdition", "Verbindung", "Classic"] as string[],
        activeProductColors: ["blau", "grün", "gelb", "schwarz", "rot", "pink", "lila", "bunt", "weiß"] as string[],
    }),
    getters: {
        products: () => {
            const catalog = useCatalogStore();
            return catalog.products.length > 0 ? catalog.products : productsData;
        }
    },
    actions: {
        getProductById(id: number) {
            return this.products.find(product => product.id === id);
        }
    },
});

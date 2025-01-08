import { defineStore } from 'pinia';
import productsData from '~/scripts/produkte.json'; // Passe den Pfad an

type Dots = {
    image: string;
    cost: number;
    length: number;
    sizeX: number;
    sizeY: number;
};

type SizeInfo = {
    value: string | number; // Die tatsächliche Größe (z. B. S, M, L)
    active: boolean; // Der Aktivitätsstatus der Größe
};

type Product = {
    name: string;
    image: string[];
    cost: number;
    saleCost: number;
    closure: string;
    description1: string;
    description2: string | null;
    descriptionheader: string;
    descriptionul1: string;
    descriptionul2: string;
    descriptionul3: string;
    descriptionul4: string | null;

    customize: boolean;
    dots: Dots[];
    active: boolean;
    id: number;
    sale: boolean;
    productCategories: string[];
    size: SizeInfo[];
};

// Store Definition
export const useProductStore = defineStore({
    id: 'productStore',
    state: () => ({
        activeProductCategories: ["StarEdition", "SmileyEdition", "Verbindung", "Classic"] as string[],
        activeProductColors: ["blau", "grün", "gelb", "schwarz", "rot", "pink", "lila", "bunt", "weiß"] as string[],
        products: productsData as Product[], // Lade die Daten direkt aus der JSON-Datei
    }),
    actions: {
        getProductById(id: number) {
            return this.products.find(product => product.id === id);
        }
    },
});

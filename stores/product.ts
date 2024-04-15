import { defineStore } from 'pinia';

type Dots = {
    image: string;
    cost: number;
    length: number;
    sizeX: number;
    sizeY: number;
}

type SizeInfo = {
    value: number; // Die tatsächliche Größe
    active: boolean; // Der Aktivitätsstatus der Größe
}


type Product = {
    name: string;
    image: string[];
    cost: number;
    closure: string,
    description: string;
    customize: boolean;
    dots: Dots[];
    active: boolean;
    id: number;
    productCategories: string[];
    size: SizeInfo[]; // Verwende jetzt SizeInfo[] statt number[]
};






// Store Definition
export const useProductStore = defineStore({
    id: 'productStore',
    state: () => ({
        activeProductCategories: ["Kategorie1", "Kategorie2"] as string[],
        // Direktes Einbetten der Produkt-Daten in den State
        products: [
            {
                name: "Beispielprodukt 1",
                id: 6,
                image: ["shirt.png", "product3.webp", "product2.webp"],
                cost: 100,
                closure: 'silver',
                customize: true,
                description: "Blau<h1>test</h1>",
                active: true,
                dots: [
                    { image: "letterH.png", length: 0.1, cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { image: "letterG.png", cost: 0.1, length: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, image: "letterG.png", cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, cost: 0.1, image: "letterG.png", sizeX: 0.1, sizeY: 0.1 },
                    { cost: 0.1, image: "letterG.png", length: 0.1, sizeX: 0.1, sizeY: 0.1 }
                ],
                productCategories: ["Kategorie1", "Kategorie2"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 212",
                id: 1,
                image: ["product2.webp"],
                cost: 100,
                closure: 'gold',
                customize: true,
                description: "Blau<h1>test</h1>",
                active: true,
                dots: [
                    { image: "letterH.png", length: 0.1, cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { image: "letterG.png", cost: 0.1, length: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, image: "letterG.png", cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, cost: 0.1, image: "letterG.png", sizeX: 0.1, sizeY: 0.1 },
                    { cost: 0.1, image: "letterG.png", length: 0.1, sizeX: 0.1, sizeY: 0.1 }
                ],
                productCategories: ["Kategorie2"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 2",
                id: 2,
                image: ["product2.webp"],
                cost: 100,
                customize: true,
                description: "Blau<h1>test</h1>",
                active: true,
                closure: 'silver',
                dots: [
                    { image: "letterH.png", length: 0.1, cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { image: "letterG.png", cost: 0.1, length: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, image: "letterG.png", cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, cost: 0.1, image: "letterG.png", sizeX: 0.1, sizeY: 0.1 },
                    { cost: 0.1, image: "letterG.png", length: 0.1, sizeX: 0.1, sizeY: 0.1 }
                ],
                productCategories: ["Kategorie1", "Kategorie2"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 3",
                id: 3,
                image: ["product2.webp"],
                cost: 100,
                customize: true,
                description: "Blau<h1>test</h1>",
                active: true,
                closure: 'silver',
                dots: [
                    { image: "letterH.png", length: 0.1, cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { image: "letterG.png", cost: 0.1, length: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, image: "letterG.png", cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
                    { length: 0.1, cost: 0.1, image: "letterG.png", sizeX: 0.1, sizeY: 0.1 },
                    { cost: 0.1, image: "letterG.png", length: 0.1, sizeX: 0.1, sizeY: 0.1 }
                ],
                productCategories: ["Kategorie1", "Kategorie2"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 4",
                id: 4,
                image: ["product2.webp"],
                customize: false,
                closure: 'silver',
                dots: [],
                active: true,
                cost: 170,
                description: "Rot",
                productCategories: ["Kategorie2", "Kategorie3"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 14, active: false }
                ],

            },
            // Fügen Sie weitere Produkte hier ein...
        ] as Product[],
    }),
    actions: {
        getProductById(productId: number) {
            return this.products.find(product => product.id === productId);
        }
    },
});

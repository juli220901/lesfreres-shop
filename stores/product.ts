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
                id: 1,
                image: ["product2.webp", "product3.webp", "product2.webp"],
                cost: 100,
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
                name: "Beispielprodukt 1",
                id: 1,
                image: ["product2.webp"],
                cost: 100,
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
                name: "Beispielprodukt 1",
                id: 1,
                image: ["product2.webp"],
                cost: 100,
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
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 1",
                id: 1,
                image: ["product2.webp"],
                cost: 100,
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
                    { value: 14, active: false }
                ],
            },
            {
                name: "Beispielprodukt 2",
                id: 2,
                image: ["product2.webp"],
                customize: false,
                dots: [],
                active: true,
                cost: 150,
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
        // Hier können Sie Aktionen definieren, um den State zu manipulieren,
        // z.B. zum Hinzufügen, Entfernen oder Aktualisieren von Produkten
    },
});

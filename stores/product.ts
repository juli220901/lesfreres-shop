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
        activeProductCategories: ["StarChain", "SmileyChain", "Verbindung", "Classic"] as string[],

        activeProductColors: ["blau", "grün", "gelb", "schwarz", "rot", "pink", "lila", "bunt", "weiß"] as string[],

        // Direktes Einbetten der Produkt-Daten in den State
        products: [
            {
                name: "Star Kette Blau",
                id: 1,
                image: ["BlueStarChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Blaues Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain", "blau"],

                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Star Kette Grün",
                id: 2,
                image: ["GreenStarChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Grünes  Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain", "grün"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Star Kette Pink",
                id: 3,
                image: ["PinkStarChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Pinkes Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain", "pink"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Star Kette Rot",
                id: 4,
                image: ["RedStarChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Rotes  Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain", "rot"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Star Kette Gelb",
                id: 5,
                image: ["YellowStarChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Gelbes Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain", "gelb"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Smiley Kette Gelb",
                id: 6,
                image: ["YellowSmileChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Gelbes Armband aus der <h1>Smiley Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["SmileyChain", "gelb"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Smiley Kette Grüm",
                id: 7,
                image: ["GreenSmileChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Grünes Armband aus der <h1>Smiley Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["SmileyChain", "grün"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Smiley Kette Pink",
                id: 8,
                image: ["PinkSmileChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Pinke Armband aus der <h1>Smiley Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["SmileyChain", "pink"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Smiley Kette Schwarz",
                id: 9,
                image: ["BlackSmileChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: true,
                description: "Schwarze Armband aus der <h1>Smiley Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["SmileyChain", "schwarz"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Smiley Kette Blau",
                id: 10,
                image: ["BlueSmileChain.webp"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Blaues Armband aus der <h1>Smiley Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["SmileyChain", "blau"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Verbindung Blau",
                id: 11,
                image: ["BlueConnect.webp"],
                cost: 4.99,
                closure: 'silver',
                customize: true,
                description: "Blaues Verbindungsstück <h3>erstelle deine persönnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsstück und setzte deine eigen Halskette zusammen!",
                active: true,
                dots: [

                ],
                productCategories: ["blau", "Verbindung"],
                size: [
                    { value: 3, active: true },
                    { value: 4, active: true },

                ],
            },
            {
                name: "Verbindung Pink",
                id: 12,
                image: ["PinkConnect.webp"],
                cost: 4.99,
                closure: 'silver',
                customize: false,
                description: "Pinkes Verbindungsstück <h3>erstelle deine persönnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsstück und setzte deine eigen Halskette zusammen!",
                active: true,
                dots: [

                ],
                productCategories: ["pink", "Verbindung"],
                size: [
                    { value: 3, active: true },
                    { value: 4, active: true },

                ],
            },
            {
                name: "Verbindung Türkis",
                id: 13,
                image: ["TurquoiseConnect.webp"],
                cost: 4.99,
                closure: 'silver',
                customize: false,
                description: "Türkisenes Verbindungsstück <h3>erstelle deine persönnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsstück und setzte deine eigen Halskette zusammen!",
                active: true,
                dots: [

                ],
                productCategories: ["türkis", "Verbindung"],
                size: [
                    { value: 3, active: true },
                    { value: 4, active: true },

                ],
            },
            {
                name: "Classic Kette Lila",
                id: 14,
                image: ["PurpleClassicChain.webp"],
                cost: 20,
                closure: 'silver',
                customize: false,
                description: "Lilanes Armband aus der <h1>Classic Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["lila", "Classic", "weiß"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Classic Kette Schwarz",
                id: 15,
                image: ["BlackClassicChain.webp"],
                cost: 20,
                closure: 'silver',
                customize: false,
                description: "Schwarze Armband aus der <h1>Classic Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["schwarz", "Classic", "weiß"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Classic Kette Gelb",
                id: 16,
                image: ["YellowClassicChain.webp"],
                cost: 20,
                closure: 'silver',
                customize: false,
                description: "Gelbes Armband aus der <h1>Classic Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["gelb", "Classic", "weiß"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Classic Kette Rot",
                id: 17,
                image: ["RedClassicChain.webp"],
                cost: 20,
                closure: 'silver',
                customize: false,
                description: "Rotes Armband aus der <h1>Classic Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["rot", "Classic", "weiß"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "Classic Kette Regenbogen",
                id: 18,
                image: ["RainbowClassicChain.webp"],
                cost: 20,
                closure: 'silver',
                customize: false,
                description: "Buntes Armband aus der <h1>Classic Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["bunt", "Classic", "weiß"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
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

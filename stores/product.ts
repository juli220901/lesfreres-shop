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
        activeProductCategories: ["StarChain"] as string[],
        // Direktes Einbetten der Produkt-Daten in den State
        products: [
            {
                name: "StarChain Blau",
                id: 1,
                image: ["BlueStarChain.png"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Blaues Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "StarChain Grün",
                id: 2,
                image: ["GreenStarChain.png"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Grünes  Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "StarChain Pink",
                id: 3,
                image: ["PinkStarChain.png"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Pinkes Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "StarChain Rot",
                id: 4,
                image: ["RedStarChain.png"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Rotes  Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain"],
                size: [
                    { value: 10, active: true },
                    { value: 12, active: true },
                    { value: 22, active: true },
                    { value: 14, active: false }
                ],
            },
            {
                name: "StarChain Gelb",
                id: 5,
                image: ["YellowStarChain.png"],
                cost: 24.99,
                closure: 'silver',
                customize: false,
                description: "Gelbes Armband aus der <h1>Star Edition</h1>",
                active: true,
                dots: [

                ],
                productCategories: ["StarChain"],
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

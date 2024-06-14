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
                "name": "Star Kette Blau",
                "id": 1.0,
                "image": [
                    "BlueStarChain.webp",
                    "BlueStarChain2.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Blaues Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "b3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "b4.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "t3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b4.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "t1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b5.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b2.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b1.png"
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b5.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "b1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "t1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "b1.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t2.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "t2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.7,
                        "cost": 0,
                        "length": 0.7,
                        "sizeX": 0.7,
                        "image": "starWhite.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "b2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b4.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b4.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png"
                    },
                    {
                        "cost": 0,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "b2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "l4.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "b1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "b4.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b2.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b3.png"
                    },
                    {
                        "image": "t1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b4.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t1.png"
                    },
                    {
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "t1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "b5.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "b1.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "t1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "l4.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b5.png",
                        "length": 0.2
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "blau"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Star Kette Gr\u00fcn",
                "id": 2.0,
                "image": [
                    "GreenStarChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Gr\u00fcnes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "image": "g3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g4.png",
                        "cost": 0
                    },
                    {
                        "image": "g1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "g3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g5.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "g4.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g4.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g1.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "g3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "cost": 0
                    },
                    {
                        "image": "g5.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "g1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "g5.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "g2.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g4.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "image": "g4.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "g1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "g3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g1.png",
                        "length": 0.2
                    },
                    {
                        "image": "g5.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g3.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g5.png"
                    },
                    {
                        "image": "g4.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "g4.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.7,
                        "image": "starWhite.png",
                        "sizeY": 0.7,
                        "length": 0.7
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g1.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g5.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "g1.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "g1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "g5.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g5.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g4.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g4.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g1.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "g5.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "g4.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g5.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g1.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "g2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g5.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "g1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "g4.png"
                    },
                    {
                        "image": "g1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "gr\u00fcn"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Star Kette Pink",
                "id": 3.0,
                "image": [
                    "PinkStarChain.webp",
                    "PinkStarChain2.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Pinkes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "l3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p4.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "p4.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "p3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "p1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "l2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p4.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "l1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "l3.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "p3.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "l2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l1.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "l3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "l1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "p3.png",
                        "length": 0.2
                    },
                    {
                        "image": "l1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "p1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t2.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l2.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "l2.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.7,
                        "sizeY": 0.7,
                        "image": "starWhite.png",
                        "sizeX": 0.7,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "l2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l1.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "p4.png"
                    },
                    {
                        "image": "p4.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "p2.png",
                        "length": 0.2
                    },
                    {
                        "image": "p1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "l3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "p3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "t2.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "p1.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l2.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l1.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "p2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "p1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l3.png",
                        "length": 0.2
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "pink"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Star Kette Rot",
                "id": 4.0,
                "image": [
                    "RedStarChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Rotes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "r1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "image": "r2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "r2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "r2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "o1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "r3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "length": 0.2,
                        "image": "o1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "r3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "r2.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "r3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "r3.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "r1.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "r1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "o1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "o1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "r1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "r3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "r1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "r3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "o1.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "r2.png"
                    },
                    {
                        "image": "r3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "r3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "r2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "r1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "r2.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "r1.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "o1.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "r3.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "r2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "r2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "r1.png"
                    },
                    {
                        "sizeX": 0.7,
                        "sizeY": 0.7,
                        "length": 0.7,
                        "cost": 0,
                        "image": "starWhite.png"
                    },
                    {
                        "image": "r3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "r1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "r2.png"
                    },
                    {
                        "image": "o1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "r2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "r2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "r3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "r1.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "r3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "r2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "o1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "r3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "r1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "r3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "r1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "r2.png"
                    },
                    {
                        "cost": 0,
                        "image": "o1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "r2.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "o1.png",
                        "cost": 0
                    },
                    {
                        "image": "r3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "o1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "r1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "r2.png",
                        "cost": 0
                    },
                    {
                        "image": "o1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "r3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "r1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "r2.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "r2.png"
                    },
                    {
                        "length": 0.2,
                        "image": "r3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "rot"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Star Kette Gelb",
                "id": 5.0,
                "image": [
                    "YellowStarChain.webp",
                    "YellowStarChain2.webp",
                    "YellowStarChain3.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Gelbes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l7.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "y2.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "l7.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l7.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y2.png"
                    },
                    {
                        "length": 0.2,
                        "image": "y3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "l7.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y2.png"
                    },
                    {
                        "length": 0.2,
                        "image": "y2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "y2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "l7.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y3.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "l7.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y2.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y2.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "sizeY": 0.7,
                        "cost": 0,
                        "sizeX": 0.7,
                        "image": "starWhite.png",
                        "length": 0.7
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y2.png"
                    },
                    {
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "cost": 0
                    },
                    {
                        "image": "y1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y1.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "l7.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "l7.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "cost": 0
                    },
                    {
                        "image": "y2.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y2.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "y2.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "l7.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l7.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l7.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "gelb"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Smiley Kette Gr\u00fcn",
                "id": 6.0,
                "image": [
                    "GreenSmileChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Gr\u00fcnes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g4.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g5.png"
                    },
                    {
                        "image": "g4.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "y3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "g3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g5.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g1.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "g5.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "sizeY": 0.9,
                        "image": "heartGreen.png",
                        "sizeX": 0.9,
                        "length": 0.9,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g4.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "g1.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g3.png"
                    },
                    {
                        "image": "g1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g5.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g5.png"
                    },
                    {
                        "cost": 0,
                        "image": "g4.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "g2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "g2.png",
                        "length": 0.2
                    },
                    {
                        "image": "g3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g5.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "g3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g1.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "g1.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g5.png"
                    },
                    {
                        "sizeX": 0.9,
                        "image": "smileyGreen2.png",
                        "sizeY": 0.9,
                        "length": 0.9,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g5.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g4.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "g1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "g5.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g2.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g4.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "g5.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g2.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "g3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "g5.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "g3.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g1.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "g1.png"
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "g2.png",
                        "length": 0.2
                    }
                ],
                "productCategories": [
                    "SmileyChain",
                    "gr\u00fcn"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Smiley Kette Gelb",
                "id": 7.0,
                "image": [
                    "YellowSmileChain.webp",
                    "YellowSmileChain2.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Gelbes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l7.png"
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "l7.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "image": "l7.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y2.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y2.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l7.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.9,
                        "cost": 0,
                        "sizeX": 0.9,
                        "image": "smileyYellow.png",
                        "sizeY": 0.9
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "y2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "y1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y2.png",
                        "length": 0.2
                    },
                    {
                        "image": "l7.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "y1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l7.png"
                    },
                    {
                        "cost": 0,
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "y2.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.9,
                        "sizeX": 0.9,
                        "length": 0.9,
                        "cost": 0,
                        "image": "heartYellow.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l7.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "y3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l7.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l7.png"
                    },
                    {
                        "image": "y2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "l7.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y2.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l7.png"
                    },
                    {
                        "cost": 0,
                        "image": "y3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "SmileyChain",
                    "gelb"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Smiley Kette Pink",
                "id": 8.0,
                "image": [
                    "PinkSmileChain.webp",
                    "PinkSmileChain2.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Pinkes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l3.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p4.png"
                    },
                    {
                        "image": "p4.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "p3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w2.png"
                    },
                    {
                        "image": "p1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "p2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p4.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l1.png",
                        "length": 0.2
                    },
                    {
                        "image": "l3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "p2.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "p2.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "smileyWhite.png",
                        "sizeX": 0.9,
                        "length": 0.9,
                        "sizeY": 0.9,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "l2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "l1.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "l3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "p3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l1.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "p2.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "p1.png"
                    },
                    {
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "p1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l2.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t2.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "l2.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "p1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "p2.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "p2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "p2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "l2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "heartPink.png",
                        "length": 0.9,
                        "sizeY": 0.9,
                        "sizeX": 0.9
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "l1.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "p4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p4.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "t2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "image": "p2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "l3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "p3.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "t2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "l1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "p2.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "p3.png"
                    }
                ],
                "productCategories": [
                    "SmileyChain",
                    "pink"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Smiley Kette Schwarz",
                "id": 9.0,
                "image": [
                    "BlackSmileChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Schwarzes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [
                    {
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "s1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "s1.png"
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "s1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "s1.png"
                    },
                    {
                        "image": "s1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "s1.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "s1.png"
                    },
                    {
                        "image": "s1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "length": 0.2
                    },
                    {
                        "image": "w1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "bl1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.9,
                        "sizeY": 0.9,
                        "cost": 0,
                        "sizeX": 0.9,
                        "image": "heartBlack.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "bl1.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "s1.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "s1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "s1.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "s1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "s1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "s1.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "s1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "bl1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "s1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.9,
                        "length": 0.9,
                        "sizeY": 0.9,
                        "cost": 0,
                        "image": "smileyBlack.png"
                    },
                    {
                        "image": "s1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "bl1.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "s1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "s1.png",
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "s1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "cost": 0
                    },
                    {
                        "image": "bl1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "s1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "bl1.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "s1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "bl1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "bl1.png"
                    }
                ],
                "productCategories": [
                    "SmileyChain",
                    "schwarz"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Smiley Kette Blau",
                "id": 10.0,
                "image": [
                    "BlueSmileChain.webp",
                    "BlueSmileChain2.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Blaues Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "t3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "b4.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "t3.png"
                    },
                    {
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b5.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "t2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b4.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "b5.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "b1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "t1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.9,
                        "image": "heartBlue2.png",
                        "length": 0.9,
                        "sizeX": 0.9,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b1.png",
                        "cost": 0
                    },
                    {
                        "image": "t2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "b3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "t2.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "b2.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "b4.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "b4.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b2.png",
                        "length": 0.2
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "t2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b2.png"
                    },
                    {
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "b1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "b2.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b5.png"
                    },
                    {
                        "cost": 0,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b2.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "cost": 0,
                        "image": "t1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.9,
                        "cost": 0,
                        "sizeY": 0.9,
                        "length": 0.9,
                        "image": "smileyBlue.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b5.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b1.png",
                        "length": 0.2
                    },
                    {
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "t1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b5.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "b5.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "b1.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "t1.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b4.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "l4.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b5.png"
                    },
                    {
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "SmileyChain",
                    "blau"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Classic Kette Lila",
                "id": 11.0,
                "image": [
                    "PurpleClassicChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Lilanes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "p2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "w2.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p2.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "p2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "p2.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "p2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    }
                ],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "lila"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Classic Kette Schwarz",
                "id": 12.0,
                "image": [
                    "BlackClassicChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Schwarzes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "w1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "bl1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w2.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "bl1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "bl1.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w1.png"
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "schwarz"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Classic Kette Gelb",
                "id": 13.0,
                "image": [
                    "YellowClassicChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Gelbes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "w1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w2.png"
                    },
                    {
                        "length": 0.2,
                        "image": "w2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    }
                ],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "gelb"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Classic Kette Rot",
                "id": 14.0,
                "image": [
                    "RedClassicChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Rotes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "image": "r1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "r1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "w1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "r1.png",
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "r1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "image": "w2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w2.png"
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "r1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w2.png",
                        "sizeX": 0.3
                    }
                ],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "rot"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Classic Kette Regenbogen",
                "id": 15.0,
                "image": [
                    "RainbowClassicChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": true,
                "description": "Buntes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "w1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "r1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w2.png"
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "image": "g1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w2.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "b1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "image": "w2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "image": "p1.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w2.png",
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w2.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "bl1.png",
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "image": "w1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w2.png",
                        "length": 0.2
                    }
                ],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "bunt"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
            {
                "name": "Verbindung Blau",
                "id": 16.0,
                "image": [
                    "BlueConnect.webp"
                ],
                "cost": 4.99,
                "closure": "silver",
                "customize": true,
                "description": "Blaues Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t1.png"
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "b3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t3.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "t1.png",
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "b3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t2.png"
                    },
                    {
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "b5.png"
                    },
                    {
                        "length": 0.2,
                        "image": "t3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "b5.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "Verbindung",
                    "blau"
                ],
                "size": [
                    {
                        "value": 3,
                        "active": true
                    },
                    {
                        "value": 4,
                        "active": true
                    },
                    {
                        "value": 5,
                        "active": true
                    }
                ]
            },
            {
                "name": "Verbindung Gelb",
                "id": 17.0,
                "image": [
                    "YellowConnect.webp"
                ],
                "cost": 4.99,
                "closure": "silver",
                "customize": true,
                "description": "Gelbes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "y1.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "y1.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w1.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "cost": 0,
                        "image": "y1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "y3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "y1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "y1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "y1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "y1.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "y3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "y1.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "y1.png",
                        "sizeY": 0.3
                    },
                    {
                        "image": "y3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "Verbindung",
                    "gelb"
                ],
                "size": [
                    {
                        "value": 3,
                        "active": true
                    },
                    {
                        "value": 4,
                        "active": true
                    },
                    {
                        "value": 5,
                        "active": true
                    }
                ]
            },
            {
                "name": "Verbindung T\u00fcrkis",
                "id": 18.0,
                "image": [
                    "TurquoiseConnect.webp"
                ],
                "cost": 4.99,
                "closure": "silver",
                "customize": true,
                "description": "T\u00fcrkisenes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [
                    {
                        "image": "t1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "image": "t3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t1.png",
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t1.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t2.png",
                        "sizeX": 0.3
                    },
                    {
                        "image": "t1.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "t3.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "t1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "t2.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "t2.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "Verbindung",
                    "t\u00fcrkis"
                ],
                "size": [
                    {
                        "value": 3,
                        "active": true
                    },
                    {
                        "value": 4,
                        "active": true
                    },
                    {
                        "value": 5,
                        "active": true
                    }
                ]
            },
            {
                "name": "Verbindung Wei\u00df",
                "id": 19.0,
                "image": [
                    "WhiteConnect.webp"
                ],
                "cost": 4.99,
                "closure": "silver",
                "customize": true,
                "description": "Wei\u00dfes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "w3.png"
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w1.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "cost": 0,
                        "image": "w2.png"
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    },
                    {
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png"
                    },
                    {
                        "length": 0.2,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    }
                ],
                "productCategories": [
                    "Verbindung",
                    "wei\u00df"
                ],
                "size": [
                    {
                        "value": 3,
                        "active": true
                    },
                    {
                        "value": 4,
                        "active": true
                    },
                    {
                        "value": 5,
                        "active": true
                    }
                ]
            },
            {
                "name": "Verbindung Pink",
                "id": 20.0,
                "image": [
                    "PinkConnect.webp"
                ],
                "cost": 4.99,
                "closure": "silver",
                "customize": true,
                "description": "Pinkes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [
                    {
                        "cost": 0,
                        "image": "p2.png",
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l3.png",
                        "length": 0.2,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "p4.png",
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l1.png"
                    },
                    {
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "l2.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "image": "l2.png",
                        "cost": 0
                    },
                    {
                        "image": "p3.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "p4.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "p1.png",
                        "length": 0.2,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "l1.png",
                        "length": 0.2
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l2.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "p1.png"
                    },
                    {
                        "length": 0.2,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "p2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2
                    },
                    {
                        "image": "t2.png",
                        "cost": 0,
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "image": "l2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.2,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
                        "image": "l1.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "p4.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
                    }
                ],
                "productCategories": [
                    "Verbindung",
                    "pink"
                ],
                "size": [
                    {
                        "value": 3,
                        "active": true
                    },
                    {
                        "value": 4,
                        "active": true
                    },
                    {
                        "value": 5,
                        "active": true
                    }
                ]
            },
            {
                "name": "T-Shirt",
                "id": 21.0,
                "image": [
                    "black.webp"
                ],
                "cost": 40.00,
                "closure": "silver",
                "customize": true,
                "description": "<h2>Thunder T-Shirt</h2> <br> Aufgrund von Lieferschwierigkeiten dauert der Versand 1-2 Wochen.",
                "active": false,
                "dots": [],
                "productCategories": [
                    "T-Shirt"
                ],
                "size": [
                    {
                        "value": "S",
                        "active": true
                    },
                    {
                        "value": "M",
                        "active": true
                    },
                    {
                        "value": "L",
                        "active": true
                    }
                ]
            }, {
                "name": "EM Special Kette",
                "id": 22.0,
                "image": [
                    "germany.webp"
                ],
                "cost": 20.00,
                "closure": "silver",
                "customize": false,
                "description": "Besonderes Speciel für die Heim-Em. Supporte in den Farben unseres Teams! (man munkelt es gibt Rabattcodes auf Instagram nach einem deutschen Sieg)",
                "active": false,
                "dots": [],
                "productCategories": [
                    "gelb", "schwarz", "rot"
                ],
                "size": [
                    {
                        "value": 12,
                        "active": true
                    },
                    {
                        "value": 13,
                        "active": true
                    },
                    {
                        "value": 14,
                        "active": true
                    },
                    {
                        "value": 15,
                        "active": true
                    },
                    {
                        "value": 16,
                        "active": true
                    },
                    {
                        "value": 17,
                        "active": true
                    }
                ]
            },
        ] as Product[],
    }),
    actions: {
        getProductById(id: number) {
            return this.products.find(product => product.id === id);
        }
    },
});

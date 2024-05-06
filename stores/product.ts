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
                "name": "Star Kette Blau1",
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
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "l4.png",
                        "sizeY": 0.3,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "b5.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "b4.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "b5.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "w3.png",
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "length": 0.1,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "b2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "t2.png"
                    },
                    {
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "b2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b4.png",
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "b4.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "l4.png",
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b4.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "cost": 0,
                        "image": "b2.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b1.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b2.png",
                        "sizeX": 0.3,
                        "length": 0.1,
                        "cost": 0
                    },
                    {
                        "image": "b1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b2.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "image": "t2.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t1.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png",
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b4.png",
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "length": 0.1,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t1.png",
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "image": "b1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t1.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l4.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t3.png",
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b1.png",
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "t2.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b4.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b1.png",
                        "length": 0.1,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "t3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t3.png"
                    },
                    {
                        "image": "t3.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b5.png"
                    },
                    {
                        "sizeX": 0.3,
                        "image": "l4.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l4.png",
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.1,
                        "image": "w3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "image": "l4.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "t1.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b2.png",
                        "length": 0.1
                    },
                    {
                        "image": "t2.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "l4.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "image": "l4.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "t2.png"
                    },
                    {
                        "image": "b5.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "b3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "image": "t3.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "image": "l4.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "w3.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "b4.png"
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "image": "l4.png",
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "b1.png",
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "b3.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "b4.png",
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "t3.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "image": "t3.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "b3.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "image": "b3.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "image": "t1.png",
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "t3.png"
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.1,
                        "image": "b3.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "t2.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b5.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "t1.png"
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "image": "t1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "b3.png"
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.1,
                        "image": "b1.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "t3.png",
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png",
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "sizeX": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "t3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "b4.png"
                    },
                    {
                        "length": 0.1,
                        "image": "t1.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "cost": 0,
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "b3.png",
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3,
                        "image": "b2.png",
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "b2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "t1.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "l4.png"
                    },
                    {
                        "length": 0.1,
                        "image": "t2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "b4.png"
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "image": "b1.png",
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "b2.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "t1.png",
                        "length": 0.1,
                        "cost": 0
                    },
                    {
                        "sizeX": 0.3,
                        "image": "t3.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1
                    },
                    {
                        "image": "t3.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0,
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b1.png",
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b5.png",
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "b5.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "t1.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "t2.png"
                    },
                    {
                        "sizeY": 0.3,
                        "image": "b5.png",
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b4.png"
                    },
                    {
                        "length": 0.1,
                        "image": "b3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "b5.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0
                    },
                    {
                        "sizeY": 0.3,
                        "image": "l4.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "t3.png",
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "b5.png"
                    },
                    {
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "image": "t2.png",
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "image": "b3.png"
                    },
                    {
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "b3.png",
                        "sizeY": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "l4.png",
                        "cost": 0
                    },
                    {
                        "length": 0.1,
                        "image": "b5.png",
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "image": "b2.png",
                        "sizeY": 0.3,
                        "length": 0.1,
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "b3.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png",
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.1,
                        "image": "t3.png"
                    },
                    {
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "b2.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t2.png",
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "image": "b1.png",
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.1,
                        "image": "b3.png"
                    },
                    {
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t1.png",
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "t3.png",
                        "length": 0.1
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "image": "t3.png",
                        "cost": 0
                    },
                    {
                        "image": "l4.png",
                        "sizeY": 0.3,
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3
                    },
                    {
                        "length": 0.1,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "image": "l4.png"
                    },
                    {
                        "length": 0.1,
                        "sizeY": 0.3,
                        "image": "b4.png",
                        "sizeX": 0.3,
                        "cost": 0
                    },
                    {
                        "image": "w3.png",
                        "length": 0.1,
                        "cost": 0,
                        "sizeY": 0.3,
                        "sizeX": 0.3
                    },
                    {
                        "sizeX": 0.3,
                        "length": 0.1,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "t3.png"
                    }
                ],
                "productCategories": [
                    "StarChain",
                    "blau"
                ],
                "size": [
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
                "customize": false,
                "description": "Gr\u00fcnes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarChain",
                    "gr\u00fcn"
                ],
                "size": [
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
                    "PinkStarChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": false,
                "description": "Pinkes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarChain",
                    "pink"
                ],
                "size": [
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
                "customize": false,
                "description": "Rotes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarChain",
                    "rot"
                ],
                "size": [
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
                    "YellowStarChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": false,
                "description": "Gelbes Armband aus der <h1>Star Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarChain",
                    "gelb"
                ],
                "size": [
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
                "customize": false,
                "description": "Gr\u00fcnes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [],
                "productCategories": [
                    "SmileyChain",
                    "gr\u00fcn"
                ],
                "size": [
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
                    "YellowSmileChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": false,
                "description": "Gelbes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [],
                "productCategories": [
                    "SmileyChain",
                    "gelb"
                ],
                "size": [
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
                    "PinkSmileChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": false,
                "description": "Pinkes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [],
                "productCategories": [
                    "SmileyChain",
                    "pink"
                ],
                "size": [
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
                "customize": false,
                "description": "Schwarzes Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [],
                "productCategories": [
                    "SmileyChain",
                    "schwarz"
                ],
                "size": [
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
                    "BlueSmileChain.webp"
                ],
                "cost": 20.0,
                "closure": "silver",
                "customize": false,
                "description": "Blaues Armband aus der <h1>Smiley Edition</h1>\"",
                "active": true,
                "dots": [],
                "productCategories": [
                    "SmileyChain",
                    "blau"
                ],
                "size": [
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
                "customize": false,
                "description": "Lilanes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "lila"
                ],
                "size": [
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
                "customize": false,
                "description": "Schwarzes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "schwarz"
                ],
                "size": [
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
                "customize": false,
                "description": "Gelbes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "gelb"
                ],
                "size": [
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
                "customize": false,
                "description": "Rotes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "rot"
                ],
                "size": [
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
                "customize": false,
                "description": "Buntes Armband aus der <h1>Classic Edition</h1>",
                "active": true,
                "dots": [],
                "productCategories": [
                    "Classic",
                    "wei\u00df",
                    "bunt"
                ],
                "size": [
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
                "customize": false,
                "description": "Blaues Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [],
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
                "customize": false,
                "description": "Gelbes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [],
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
                "customize": false,
                "description": "T\u00fcrkisenes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [],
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
                "customize": false,
                "description": "Wei\u00dfes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [],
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
                "customize": false,
                "description": "Pinkes Verbindungsst\u00fcck <h3>erstelle deine pers\u00f6nnliche Halskette</h3>kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "active": true,
                "dots": [],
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
            }
        ] as Product[],
    }),
    actions: {
        getProductById(productId: number) {
            return this.products.find(product => product.id === productId);
        }
    },
});

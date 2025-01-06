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
    saleCost: number;
    closure: string,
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
    size: SizeInfo[]; // Verwende jetzt SizeInfo[] statt number[]
};






// Store Definition
export const useProductStore = defineStore({
    id: 'productStore',
    state: () => ({
        activeProductCategories: ["StarEdition", "SmileyEdition", "Verbindung", "Classic"] as string[],

        activeProductColors: ["blau", "grün", "gelb", "schwarz", "rot", "pink", "lila", "bunt", "weiß"] as string[],

        // Direktes Einbetten der Produkt-Daten in den State
        products: [
            {
                "name": "Star Armband Blau",
                "id": 1.0,
                "image": [
                    "BlueStarChain.webp",
                    "BlueStarChain2.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Farbe: Blau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b5.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b5.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "starWhite.png",
                        "length": 0.7,
                        "cost": 0,
                        "sizeX": 0.7,
                        "sizeY": 0.7
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b5.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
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
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b5.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "w3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "l4.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "t3.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "image": "b2.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    }
                ],
                "productCategories": [
                    "StarEdition",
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
                "name": "Star Armband Gr\u00fcn",
                "id": 2.0,
                "image": [
                    "GreenStarChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Farbe: Gr\u00fcn",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [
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
                    "StarEdition",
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
                "name": "Star Armband Pink",
                "id": 3.0,
                "image": [
                    "PinkStarChain.webp",
                    "PinkStarChain2.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Farbe: Pink",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [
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
                    }
                ],
                "productCategories": [
                    "StarEdition",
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
                "name": "Star Armband Rot",
                "id": 4.0,
                "image": [
                    "RedStarChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Farbe: Rot",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [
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
                    "StarEdition",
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
                "name": "Star Armband Gelb",
                "id": 5.0,
                "image": [
                    "YellowStarChain.webp",
                    "YellowStarChain2.webp",
                    "YellowStarChain3.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Farbe: Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [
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
                    "StarEdition",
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
                "name": "Smiley Armband Gr\u00fcn",
                "id": 6.0,
                "image": [
                    "GreenSmileChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Farbe: Gr\u00fcn",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "g3.png"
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
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "g2.png",
                        "sizeX": 0.3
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
                    "SmileyEdition",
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
                "name": "Smiley Armband Gelb",
                "id": 7.0,
                "image": [
                    "YellowSmileChain.webp",
                    "YellowSmileChain2.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Farbe: Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "image": "y1.png",
                        "length": 0.2,
                        "cost": 0,
                        "sizeX": 0.3,
                        "sizeY": 0.3
                    },
                    {
                        "cost": 0,
                        "length": 0.2,
                        "image": "y2.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3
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
                    "SmileyEdition",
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
                "name": "Smiley Armband Pink",
                "id": 8.0,
                "image": [
                    "PinkSmileChain.webp",
                    "PinkSmileChain2.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Farbe: Pink",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "sizeY": 0.3,
                        "cost": 0,
                        "image": "p3.png",
                        "length": 0.2,
                        "sizeX": 0.3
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
                    "SmileyEdition",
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
                "name": "Smiley Armband Schwarz",
                "id": 9.0,
                "image": [
                    "BlackSmileChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Farbe: Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "image": "s1.png",
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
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
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2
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
                    "SmileyEdition",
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
                "name": "Smiley Armband Blau",
                "id": 10.0,
                "image": [
                    "BlueSmileChain.webp",
                    "BlueSmileChain2.webp"
                ],
                "cost": 12.99,
                "saleCost": 9.99,
                "sale": true,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Farbe: Blau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                    "SmileyEdition",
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
                "name": "Classic Armband Lila",
                "id": 11.0,
                "image": [
                    "PurpleClassicChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Farbe: Wei\u00df & Lila",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "length": 0.2,
                        "sizeX": 0.3,
                        "cost": 0,
                        "image": "w3.png"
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
                        "cost": 0,
                        "sizeY": 0.3,
                        "length": 0.2,
                        "image": "w3.png",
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
                        "length": 0.2,
                        "sizeY": 0.3,
                        "cost": 0,
                        "sizeX": 0.3,
                        "image": "w3.png"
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
                "name": "Classic Armband Schwarz",
                "id": 12.0,
                "image": [
                    "BlackClassicChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Farbe: Wei\u00df & Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
                        "length": 0.2,
                        "image": "w3.png"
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
                "name": "Classic Armband Gelb",
                "id": 13.0,
                "image": [
                    "YellowClassicChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Farbe: Wei\u00df & Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "name": "Classic Armband Rot",
                "id": 14.0,
                "image": [
                    "RedClassicChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Farbe: Wei\u00df & Rot",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "image": "w3.png",
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0,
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
                        "cost": 0,
                        "sizeX": 0.3,
                        "length": 0.2,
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
                "name": "Classic Armband Regenbogen",
                "id": 15.0,
                "image": [
                    "RainbowClassicChain.webp"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Farbe: Bunt",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                        "image": "w2.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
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
                        "image": "w3.png",
                        "length": 0.2,
                        "sizeY": 0.3,
                        "sizeX": 0.3,
                        "cost": 0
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
                        "cost": 0,
                        "image": "w3.png",
                        "sizeX": 0.3,
                        "sizeY": 0.3,
                        "length": 0.2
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": null,
                "descriptionul1": "Farbe: Blau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": null,
                "descriptionul1": "Farbe: Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": null,
                "descriptionul1": "Farbe: T\u00fcrkis",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": null,
                "descriptionul1": "Farbe: Wei\u00df",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": null,
                "descriptionul1": "Farbe: Pink",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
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
                "name": "Thunder Shirt Wei\u00df",
                "id": 21.0,
                "image": [
                    "shirt1.webp",
                    "shirt2.webp",
                    "shirt3.webp",
                    "black.webp"
                ],
                "cost": 40.0,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Das ikonische",
                "description2": null,
                "descriptionheader": "Thunder T-Shirt",
                "descriptionul1": "Farbe: Wei\u00df & Schwarz",
                "descriptionul2": "printed in Germany",
                "descriptionul3": "100% Baumwolle",
                "descriptionul4": "regular fit",
                "active": true,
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
            },
            {
                "name": "Thunder Shirt Schwarz",
                "id": 22.0,
                "image": [
                    "shirtBlack1.jpg",
                    "shirtBlack2.jpg"
                ],
                "cost": 40.0,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": false,
                "description1": "Das ikonische",
                "description2": null,
                "descriptionheader": "Thunder T-Shirt",
                "descriptionul1": "Farbe: Wei\u00df & Schwarz",
                "descriptionul2": "printed in Germany",
                "descriptionul3": "100% Baumwolle",
                "descriptionul4": "regular fit",
                "active": true,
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
            }
        ] as Product[],
    }),
    actions: {
        getProductById(id: number) {
            return this.products.find(product => product.id === id);
        }
    },
});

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
                "name": "Chaos Armband",
                "id": 201.0,
                "image": [
                    "chaosBlack.jpg",
                    "chaosBlack1.jpg"
                ],
                "cost": 14.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": null,
                "description2": null,
                "descriptionheader": "Chaos Armband",
                "descriptionul1": "Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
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
                "name": "Star Armband Grau",
                "id": 105.0,
                "image": [
                    "StarGrau.jpg",
                    "StarGrau1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Grau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarEdition",
                    "grau"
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
                "id": 102.0,
                "image": [
                    "StarGruen.jpg",
                    "StarGruen1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Gr\u00fcn",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "id": 103.0,
                "image": [
                    "StarPink.jpg",
                    "StarPink1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Pink",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "id": 104.0,
                "image": [
                    "StarRot.jpg",
                    "StarRot1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Rot",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "name": "Star Armband Blau",
                "id": 101.0,
                "image": [
                    "StarBlau.jpg",
                    "StarBlau1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Blau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "name": "Star Armband Schwarz",
                "id": 106.0,
                "image": [
                    "StarSchwarz.jpg",
                    "StarSchwarz1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarEdition",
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
                "name": "Star Armband Wei\u00df",
                "id": 107.0,
                "image": [
                    "StarWei\u00df.jpg",
                    "StarWei\u00df1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Wei\u00df",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarEdition",
                    "wei\u00df"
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
                "name": "Star Armband Orange",
                "id": 108.0,
                "image": [
                    "StarOrange.jpg",
                    "StarOrange1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "Orange",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarEdition",
                    "orange"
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
                "name": "Star Armband T\u00fcrkis",
                "id": 109.0,
                "image": [
                    "StarTuerkis.jpg",
                    "StarTuerkis1.jpg"
                ],
                "cost": 12.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Star Edition",
                "descriptionul1": "T\u00fcrkis",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
                "productCategories": [
                    "StarEdition",
                    "t\u00fcrkis"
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Gr\u00fcn",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Pink",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Smiley Edition",
                "descriptionul1": "Blau",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Wei\u00df & Lila",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Wei\u00df & Schwarz",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Wei\u00df & Gelb",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Wei\u00df & Rot",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Armband aus der",
                "description2": null,
                "descriptionheader": "Classic Edition",
                "descriptionul1": "Bunt",
                "descriptionul2": "made in Germany",
                "descriptionul3": "Verschluss: Silber",
                "descriptionul4": null,
                "active": true,
                "dots": [],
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
                "customize": true,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": "Blau",
                "descriptionul1": "made in Germany",
                "descriptionul2": "Verschluss: Silber",
                "descriptionul3": null,
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": "Gelb",
                "descriptionul1": "made in Germany",
                "descriptionul2": "Verschluss: Silber",
                "descriptionul3": null,
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": "T\u00fcrkis",
                "descriptionul1": "made in Germany",
                "descriptionul2": "Verschluss: Silber",
                "descriptionul3": null,
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": "Wei\u00df",
                "descriptionul1": "made in Germany",
                "descriptionul2": "Verschluss: Silber",
                "descriptionul3": null,
                "descriptionul4": null,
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
                "cost": 3.99,
                "saleCost": 0.0,
                "sale": false,
                "closure": "silver",
                "customize": true,
                "description1": "Erstelle deine pers\u00f6nnliche Halskette",
                "description2": "Kombiniere einfach zwei Armketten mit einem Verbindungsst\u00fcck und setzte deine eigen Halskette zusammen!",
                "descriptionheader": "Pink",
                "descriptionul1": "made in Germany",
                "descriptionul2": "Verschluss: Silber",
                "descriptionul3": null,
                "descriptionul4": null,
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
                "customize": true,
                "description1": "Das ikonische",
                "description2": null,
                "descriptionheader": "Thunder T-Shirt",
                "descriptionul1": "Wei\u00df & Schwarz",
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
                        "value": 100,
                        "active": true
                    },
                    {
                        "value": 200,
                        "active": true
                    },
                    {
                        "value": 300,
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
                "customize": true,
                "description1": "Das ikonische",
                "description2": null,
                "descriptionheader": "Thunder T-Shirt",
                "descriptionul1": "Wei\u00df & Schwarz",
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
                        "value": 100,
                        "active": true
                    },
                    {
                        "value": 200,
                        "active": true
                    },
                    {
                        "value": 300,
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

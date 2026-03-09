import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useDotsStore } from '~/stores/dots';



export default defineNuxtPlugin(nuxtApp => {
    const shoppingcartStore = useShoppingcartStore();
    const dotsStore = useDotsStore();
    const addAllDotsToCart = async (
        input: string[][],
        cost: number, // Direkte Verwendung von 'number' Typ
        maxLength: number, // Direkte Verwendung von 'number' Typ
        closure: string
    ) => {

        let Name = "";
        if (maxLength < 8) {
            Name = "Verbindung";
        } else if (maxLength > 16) {
            Name = "Halskette";
        } else {
            Name = "Kette";

        }

        maxLength = Math.floor(maxLength);

        if (true) {
            shoppingcartStore.addItemWithValidation({
                length: maxLength,
                costItem: cost,
                allDots: input,
                description: "Personalisierte " + Name,
                closureType: closure,
                customized: true,
                id: 0,
                itemCount: 1,
                image: [],
                inspirationAuthorId: dotsStore.inspirationAuthorId
            });

            // 📊 Tracking: add_to_cart event for custom items
            if (import.meta.client) {
                window.dataLayer = window.dataLayer || []
                window.dataLayer.push({
                    event: 'add_to_cart',
                    ecommerce: {
                        currency: 'EUR',
                        value: cost,
                        items: [{
                            item_id: '0',
                            item_name: 'Personalisierte ' + Name,
                            price: cost,
                            quantity: 1,
                        }]
                    }
                })
            }

            return "Kette zum Warenkorb hinzugefügt!";
        }
    };

    nuxtApp.provide('addAllDotsToCart', addAllDotsToCart);
});

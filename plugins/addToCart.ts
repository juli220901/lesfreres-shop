import { useShoppingcartStore } from '~/stores/shoppingcart';




export default defineNuxtPlugin(nuxtApp => {
    const shoppingcartStore = useShoppingcartStore();
    const addAllDotsToCart = async (
        input: string[][],
        cost: number, // Direkte Verwendung von 'number' Typ
        maxLength: number, // Direkte Verwendung von 'number' Typ
        length: number,
        closure: string
    ) => {
        if (length >= (maxLength - 1)) {
            shoppingcartStore.addItemWithValidation({


                length: maxLength,
                costItem: cost,
                allDots: input,
                description: 'Personalisierte Kette',
                closureType: closure,
                customized: true,
                id: 0,
                image: ''
            });

            return "Kette zum Warenkorb hinzugefügt!";
        } else {
            return "Zu wenig Perlen ausgewählt";
        }
    };

    nuxtApp.provide('addAllDotsToCart', addAllDotsToCart);
});

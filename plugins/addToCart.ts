import { useShoppingcartStore } from '~/stores/shoppingcart';




export default defineNuxtPlugin(nuxtApp => {
    const shoppingcartStore = useShoppingcartStore();
    const addAllDotsToCart = async (
        input: string[][],
        cost: number, // Direkte Verwendung von 'number' Typ
        maxLength: number, // Direkte Verwendung von 'number' Typ
        length: number
    ) => {
        if (length >= (maxLength - 1)) {
            shoppingcartStore.addItemWithValidation({
                length: maxLength, // Hier verwenden wir 'maxLength'
                costItem: cost, // Verwenden Sie den Parameter 'cost' direkt
                allDots: input,
                description: 'Personalisierte Kette',
                customized: true,
            });

            return "Kette zum Warenkorb hinzugefügt!";
        } else {
            return "Zu wenig Perlen ausgewählt";
        }
    };

    nuxtApp.provide('addAllDotsToCart', addAllDotsToCart);
});

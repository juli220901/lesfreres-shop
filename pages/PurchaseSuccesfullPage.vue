<template>
    <div v-if="purchase_units">
        <title>Erfolgreich bestellt :)</title>

        <h1 style="text-align: center; margin-bottom: 90px;">Ihr Kauf war erfolgreich!</h1>

        <div class="mainContainerOutside">
            <div class="mainContainer1">
                <div v-for="(item, index) in shoppingcartStore.purchaseDetails.item" :key="index"
                    class="containerOutside" style="display: flex; align-items: center;">
                    <p class="containerText" style="margin-right: 10px; text-align: center;">{{ item.description }}</p>
                    <div>
                        <p class="containerText" style="text-align: center;">{{ (item.costItem.toFixed(2) -
                            item.costItem.toFixed(2) *
                            shoppingcartStore.purchaseSale).toFixed(2) }} €</p>

                    </div>
                    <p v-if="shoppingcartStore.purchaseDetails.paypalDetails.purchase_units[0].items[index]"
                        class="containerText" style="text-align: center;">Menge: {{
                            shoppingcartStore.purchaseDetails.paypalDetails.purchase_units[0].items[index].quantity
                        }}</p>

                </div>

                <div class="containerOutside" style="display: flex;">
                    <p class="containerText" style=" text-align: center;">Versand: </p>
                    <p style=" text-align: center;" class="containerText">{{
                        shoppingcartStore.purchaseDetails.paypalDetails.purchase_units[0].amount.breakdown.shipping.value
                    }} €</p>
                </div>

                <div class="containerOutsideGesamt" style="display: flex; text-align: center;">
                    <p class="containerText" style=" text-align: center;">Gesamtpreis: </p>
                    <p class="containerText">{{
                        shoppingcartStore.purchaseDetails.paypalDetails.purchase_units[0].amount.value
                    }} €</p>
                </div>
            </div>
        </div>
    </div>
    <div style="display: flex; margin-top: 25px; width: 100%; justify-content: center;">
        <button @click="goToStart">Zur Startseite</button>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'; // Importiere useRouter
import { useShoppingcartStore } from '~/stores/shoppingcart';

const router = useRouter(); // Erhalte die router-Instanz
const shoppingcartStore = useShoppingcartStore();

// Diese Funktion scheint nur zu Testzwecken zu existieren. Wenn sie nicht benötigt wird, kann sie entfernt werden.
const test = async () => {
    console.log(shoppingcartStore.purchaseDetails);
};

const goToStart = async () => {
    router.push({ path: `/` });
};
</script>


<style scope lang="scss">
@import '~/style.scss';

.containerText {
    width: 110px;
    padding-left: 5px;
}

.containerOutside {
    border: 1px solid black;
    background-color: $primary-color;
    border-radius: 5px;
    margin-bottom: 5px;
}

.containerOutsideGesamt {
    margin-top: 10px;
    border: 2px solid black;
    background-color: $primary-color;
    border-radius: 5px;
}

.mainContainer1 {
    height: auto;
    justify-content: center;
    /* Horizontale Zentrierung */
    width: 340px;
    border: 2px solid black;
    padding: 10px;
    background-color: $primary-color;
    border-radius: 5px;
}

.mainContainerOutside {
    width: auto;
    justify-content: center;
    display: flex;
}
</style>
<template>
    <div>
        <h1 style="text-align: center; margin-bottom: 90px;">Ihr Kauf war erfolgreich!</h1>

        <div class="mainContainerOutside">
            <div class="mainContainer1">
                <div v-for="(item, index) in shoppingcartStore.purchaseDetails.item" key="index" class="containerOutside"
                    style="display: flex;">
                    <p class="container" style="margin-right: 10px; text-align: center;">{{ item.description }}</p>
                    <p class="container">{{ item.costItem.toFixed(2) }} €</p>
                </div>
                <div class="containerOutsideGesamt" style="display: flex;">
                    <p class="container" style="margin-right: 10px; text-align: center;">Gesamtpreis: </p>
                    <p class="container">{{ shoppingcartStore.purchaseDetails.paypalDetails.purchase_units[0].amount.value
                    }} €
                    </p>
                </div>

            </div>
        </div>
        <div style="display: flex; margin-top: 25px; width: 100%; justify-content: center;">
            <button @click="goToStart" class="button">Zur
                Startseite</button>
        </div>


    </div>
</template>
<script>
import { useRouter } from 'vue-router'; // Importiere useRouter

import { useShoppingcartStore } from '~/stores/shoppingcart';
export default {

    setup() {
        const router = useRouter(); // Erhalte die router-Instanz


        const shoppingcartStore = useShoppingcartStore();
        const test = async () => {
            console.log(shoppingcartStore.purchaseDetails)
        }

        const goToStart = async () => {
            router.push({ path: `/` });
        }
        return {
            test,
            shoppingcartStore,
            goToStart
        }
    }
}
</script>

<style scope>
.container {
    width: 140px;
    padding-left: 10px;
}

.containerOutside {
    border: 1px solid black;
    background-color: white;
    border-radius: 5px;
    margin-bottom: 5px;
}

.containerOutsideGesamt {
    margin-top: 10px;
    border: 2px solid black;
    background-color: white;
    border-radius: 5px;
}

.mainContainer1 {
    height: auto;
    justify-content: center;
    /* Horizontale Zentrierung */
    width: 250px;
    border: 2px solid black;
    padding: 10px;
}

.mainContainerOutside {
    width: auto;
    justify-content: center;
    display: flex;
}

.button {
    border: 2px solid black;
    background-color: white;
    border-radius: 5px;
    /* Abgerundete Ecken */
    font-size: large;
    font-family: Times New Roman, serif;
    color: black;

}
</style>
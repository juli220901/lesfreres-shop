<template>
    <div>
        <h1 class="center">Einkaufswagen</h1>
            <!-- Iteration über die einzelnen Kosten der Items und somit über alle Items im Warenkorb -->
            <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="cartItem">
                <div class="cartItemContent">
                    <div class="category">Kategorie: {{ item.description }}</div>
                    <div class="price">Preis: {{ item.costItem }}€</div>
                    <div class="itemNumber">Nr: {{ index + 1 }}</div>
                    <div>
                        <button class="btn" :style="{'margin-right': '10px'}" @click="removeCostItemAtIndex(index)">Löschen</button>
                        <button class="btn" @click="openEditor(index)">Bearbeiten</button>
                    </div>

                </div>
            </div>
        <h3 class="center">Gesamtkosten: {{ shoppingcartStore.totalCost }}€</h3>

        <div class="paymantBox">
            <div class="paymantBoxData">
                <div id="paypal-button-container"></div>
            </div>
        </div>
       

    </div>
</template>

<script>
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useRouter } from 'vue-router'; // Importiere useRouter
import { useDotsStore } from '~/stores/dots';
import { ref, onMounted } from 'vue';




export default {
    setup() {
        const router = useRouter(); // Erhalte die router-Instanz
        const dotsStore = useDotsStore();
        const shoppingcartStore = useShoppingcartStore();
        const price = ref(shoppingcartStore.totalCost); // Preis festlegen


        const openEditor = async (index) => {
            console.log(index)
            console.log(shoppingcartStore.items[index].allDots)
            dotsStore.setDots(shoppingcartStore.items[index].allDots);
            router.push({ path: `/EditorPage` });
        };

        const getData = async () => {
            console.log(shoppingcartStore.items)

        }

        const removeCostItemAtIndex = async (index) => {
            shoppingcartStore.removeItemAtIndex(index)
            console.log(shoppingcartStore.items)
        }

        onMounted(() => {
        if (window.paypal) {
            window.paypal.Buttons({
            createOrder: (data, actions) => {
                return actions.order.create({
                purchase_units: [{
                    amount: {
                    value: price.value // Verwendung des festgelegten Preises
                    }
                }]
                });
            },
            onApprove: (data, actions) => {
                return actions.order.capture().then((details) => {
                console.log("Zahlungsdetails:", details);

                // Logik für erfolgreiche Zahlung
                });
            },
            onError: (err) => {
                console.error("PayPal-Zahlungsfehler", err);
                alert("Ein Fehler ist aufgetreten: " + err.message);
                // Weitere Fehlerbehandlungslogik hier
            }
            }).render('#paypal-button-container');
        }
        });

        return {
            getData,
            shoppingcartStore,
            removeCostItemAtIndex,
            openEditor
        }
    }
}


</script>

<style scoped>
.cartItem {
  border: 2px solid black;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 4px; /* Abgerundete Ecken */
}

.cartItemContent {
  display: flex;
  justify-content: space-between;
}

.itemImage {
  max-width: 100px; /* Adjust the max-width as needed */
}

.btn{
  border: solid 2px black;
  background-color: white;
  border-radius: 4px; /* Abgerundete Ecken */
}

.paymantBox {
    display: flex;
    justify-content: center; /* Zentriert den Inhalt horizontal */
    width: 100%;
}

.paymantBoxData {
    display: flex;
    justify-content: center; /* Zentriert den Inhalt horizontal */
    width: 100%; /* Stellt sicher, dass der Container die volle Breite einnimmt */
}

.center{
    text-align: center;
}
</style>
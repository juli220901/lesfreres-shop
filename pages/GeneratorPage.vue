<template>
    <div>
        <title>Generator</title>
        <div class="container">
            <h1>Generator</h1>
            <div class="imageContainerTop" v-if="true">
                <div class="img3Container">
                    <NuxtImg src="/images/Generator/ganz/match.webp" width="200" max-height="900px" alt="Thunder Motive"
                        sizes="(max-width: 1000px) 100vw, 600px" class="imgSmall" />
                </div>
                <div class="img3Container">
                    <NuxtImg src="/images/Generator/ganz/blue.webp" width="200" max-height="900px" alt="Thunder Motive"
                        sizes="(max-width: 1000px) 100vw, 600px" class="imgSmall" />
                </div>
                <div class="img3Container">
                    <NuxtImg src="/images/Generator/ganz/green.webp" width="400200" max-height="900px"
                        alt="Thunder Motive" sizes="(max-width: 1000px) 100vw, 600px" class="imgSmall" />
                </div>
                <div class="img3Container">
                    <NuxtImg src="/images/Generator/ganz/yellow.webp" width="200" max-height="900px"
                        alt="Thunder Motive" sizes="(max-width: 1000px) 100vw, 600px" class="imgSmall" />
                </div>



            </div>
            <div class="mainContainer">
                <!-- Button zum Generieren der Zufallszahl -->

                <div class="contentLeft halfNotMobile">



                    <h3 style="text-align: center;">Regeln:</h3>
                    <ul>
                        <li>zahle 5€ und bekomme einen 5€ Gutschein + einen Colorway-Generator-Spin
                        </li>
                        <li>es wird zufällig eine Farbkombination erstellt (siehe verschiedene Colorways)
                        </li>
                        <li>nach kauf kann man seine generierte Kombination kaufen
                        </li>
                        <li>erwirbt man eine der besonderen Kombinationen (siehe oben) erhält man eine speziel Kette
                            dazu...
                        </li>


                    </ul>

                    <div v-if="showShoppingCart">
                        <button @click="goToWarenkorb()">In den Warenkorb</button>
                    </div>
                    <div v-if="freeSpin">
                        <button @click="generateRandomNumbers()">Spin</button>
                    </div>
                    <div v-if="!showShoppingCart">
                        <button @click="generateRandomNumbers()">Test Spin</button>
                    </div>


                    <div v-if="false">
                        <div v-show="!showShoppingCart" style="margin-top: 50px;">
                            <h4 style="text-align: center;">Kosten: 5€</h4>
                            <div class="paymantBoxData">

                                <div id="paypal-button-container"></div>
                            </div>
                        </div>
                    </div>





                </div>


                <div class="halfNotMobile" v-if="showColorway">
                    <h3 style="text-align: center;">Dein Colorway:</h3>
                    <div class="image-stack">
                        <NuxtImg :src="`/images/Generator/${imageTop[randomNumber1]}`" :placeholder="[400, 575]"
                            width="400" max-height="575px" alt="Wolke" class="img border"
                            sizes="(max-width: 1000px) 100vw, 600px" />
                        <NuxtImg :src="`/images/Generator/${imageMid[randomNumber2]}`" :placeholder="[400, 575]"
                            width="400" max-height="575px" alt="Thunder" class="img border"
                            sizes="(max-width: 1000px) 100vw, 600px" />
                        <NuxtImg :src="`/images/Generator/${imageBotton[randomNumber3]}`" :placeholder="[400, 575]"
                            width="400" max-height="575px" alt="Baum" class="img border"
                            sizes="(max-width: 1000px) 100vw, 600px" />
                    </div>

                </div>
                <div v-else>
                    <h4 style="margin-top: 50px; text-align: center;">Erwerbe mit etwas Glück den matching Colorway
                        (siehe unten ↓) und
                        erhalte eine extra
                        Überraschung</h4>
                    <div class="imgSingle">
                        <NuxtImg src="/images/Generator/ganz/match.webp" :placeholder="[400, 575]" width="250"
                            alt="Thunder Motive" class="img2" />
                    </div>
                </div>

            </div>

        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { collection, addDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'vue-router'; // Importiere useRouter

const isLoading = ref(false);

const triggerWebhook = async (code, details) => {

    let email = details.payer.email_address


    isLoading.value = true;
    try {
        const response = await fetch('https://hooks.zapier.com/hooks/catch/19055268/2oynfw4/', {
            method: 'POST',
            headers: {
            },
            body: JSON.stringify({
                // Hier kannst du die Daten angeben, die du an den Webhook senden möchtest
                message: code,
                mail: email,
                timestamp: new Date().toISOString()
            })
        });

        if (!response.ok) {
            throw new Error(`Fehler beim Auslösen des Webhooks: ${response.statusText}`);
        }

        const responseData = await response.json();
        console.log('Webhook erfolgreich ausgelöst:', responseData);
    } catch (error) {
        console.error('Fehler beim Auslösen des Webhooks:', error);
    } finally {
        isLoading.value = false;
    }
};


const router = useRouter(); // Erhalte die router-Instanz

const shoppingcartStore = useShoppingcartStore();
const activeUser = ref(false);

const { $auth, $firebaseFirestore } = useNuxtApp();


const showShoppingCart = ref(false)
const showColorway = ref(false)

const freeSpin = ref(false)

// Definieren der Datenvariablen
const randomNumber1 = ref(0);
const randomNumber2 = ref(0);
const randomNumber3 = ref(0);

const imageTop = ref(["cloudBlack.webp", "cloudGreen.webp", "cloudYellow.webp", "cloudBlue.webp"]);
const imageMid = ref(["thunderBlack.webp", "thunderGreen.webp", "thunderYellow.webp", "thunderBlue.webp"]);
const imageBotton = ref(["treeBlack.webp", "treeGreen.webp", "treeYellow.webp", "treeBlue.webp"]);


onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});

// Methode zum Generieren der Zufallszahlen
const generateRandomNumbers = () => {

    showColorway.value = true;
    randomNumber1.value = Math.floor(Math.random() * imageTop.value.length); // Generiert eine Zahl zwischen 0 und 7
    randomNumber2.value = Math.floor(Math.random() * imageMid.value.length);
    randomNumber3.value = Math.floor(Math.random() * imageBotton.value.length);

    freeSpin.value = false;
};


onMounted(() => {
    if (window.paypal) {
        window.paypal.Buttons({
            createOrder(data, actions) {

                let itemsPayload = [{
                    name: "Generator Spin",
                    unit_amount: {
                        currency_code: "EUR",
                        value: '5.00'
                    },
                    quantity: '1'
                }];

                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            currency_code: 'EUR',
                            value: '5.00',
                            breakdown: {
                                item_total: {
                                    currency_code: "EUR",
                                    value: 5 // Use the calculated total instead of the potentially incorrect stored value
                                },
                                shipping: {
                                    currency_code: "EUR",
                                    value: 0
                                },
                                discount: {
                                    currency_code: "EUR",
                                    value: 0
                                }
                            }
                        },
                        items: itemsPayload
                    }]
                });
            },
            onApprove: async (data, actions) => {
                const details = await actions.order.capture();
                saveOrder(details);
                showShoppingCart.value = true;
                freeSpin.value = true;
                randomNumber1.value = 0;
                randomNumber2.value = 0;
                randomNumber3.value = 0;
                addVoucher(details)

            },
            onError: (err) => {
                console.error("PayPal-Zahlungsfehler", err);
                alert("Ein Fehler ist aufgetreten: " + err.message);
            }
        }).render('#paypal-button-container');
    }
});

const saveOrder = async (paypalDetails) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";
    const myObject = {
        processed: "no",
        userId: user,
        item: "Spin",
        paypalDetails: paypalDetails,
    };


    const collectionRef = collection($firebaseFirestore, 'ordersSpin');

    try {
        const docRef = await addDoc(collectionRef, myObject);
        await updateDoc(docRef, { id: docRef.id });
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
    }
};

const addVoucher = async (details) => {
    let code = "";
    const myObject = {
        active: true,
        reuse: false,
        sale: 5,
    };

    const collectionRef = collection($firebaseFirestore, 'vouchers');

    try {
        const docRef = await addDoc(collectionRef, myObject);
        code = docRef.id;
        await updateDoc(docRef, { code: docRef.id });
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
    }

    triggerWebhook(code, details);

}

const getColor = (string) => {
    if (string.includes("Black")) {
        // Der String enthält das Wort "black"
        return "Black";
    } if (string.includes("Green")) {
        // Der String enthält das Wort "black"
        return "Green";
    } if (string.includes("Yellow")) {
        // Der String enthält das Wort "black"
        return "Yellow";
    } if (string.includes("Blue")) {
        // Der String enthält das Wort "black"
        return "Blue";
    } else {
        // Der String enthält das Wort "black" nicht
        return "?";
    }
}


const goToWarenkorb = () => {

    let desc = "T-shirt " + getColor(imageTop.value[randomNumber1.value]) + " " + getColor(imageMid.value[randomNumber2.value]) + " " + getColor(imageBotton.value[randomNumber3.value])

    shoppingcartStore.addItemWithValidation({
        length: "M",
        costItem: 30,
        description: desc,
        customized: false,
        id: 9999998,
        itemCount: 1,
        generatorImages: [imageTop.value[randomNumber1.value], imageMid.value[randomNumber2.value], imageBotton.value[randomNumber3.value]],
        image: ["customizedTee.jpg"],
    });

    router.push({ path: `/ShoppingCartPage` });

};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.halfNotMobile {
    width: 50%;

    @media (max-width: 768px) {
        width: 100%;
    }
}

.mainContainer {
    align-items: center;
    display: flex;
    flex-direction: row;

    width: 100%;

    @media (max-width: 768px) {
        flex-direction: column;
    }
}

.container {
    margin: auto;
    padding: 20px;
    width: 90%;

    @media (max-width: 768px) {
        padding: 0px;
        width: 100%;
    }
}

h1,
h2 {
    text-align: center;
    color: #333;
}

p {
    text-align: justify;
    line-height: 1.6;
}

.imgSmall {
    width: 100%;
    height: auto;
    max-width: 200px; // Ensure images don't exceed a specific size
}

.image-stack {
    border: 2px solid black;
    background-color: style.$primary-color;
    border-radius: 5px;
    position: relative;
    width: 400px;
    height: 575px;
    margin: 20px auto;

    @media (max-width: 768px) {
        width: 350px;
        height: 505px;

    }
}

.image-stack .img {
    position: absolute;
    top: 0;
    left: 0;
}

button {
    display: block;
    margin: 20px auto;
    padding: 10px 20px;
    font-size: 1em;
    cursor: pointer;
    height: 50px;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}

.img2 {
    padding: 5px;
    border: 2px solid black;
    border-radius: 5px;

    @media (max-width: 768px) {
        width: 200px;
    }
}

.img {

    @media (max-width: 768px) {
        width: 100%;
    }

}

.imageContainerTop {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap; // Allow images to wrap if needed
    width: 100%;
    text-align: center;
    margin: 20px 0;

    // Ensure images take up equal space
    & .img3Container {
        flex: 1;
        max-width: 25%; // Ensure four images fit in one row

        @media (max-width: 768px) {
            max-width: 50%; // Adjust for smaller screens
        }

        @media (max-width: 480px) {
            max-width: 100%; // Adjust for very small screens
        }
    }
}

.imgSingle {
    text-align: center;
}

.paymantBoxData {
    display: flex;
    justify-content: center;
    width: 100%;
}

.contentLeft {
    width: 50%;

    @media (max-width: 768px) {
        width: 100%; // Adjust for smaller screens
    }
}
</style>

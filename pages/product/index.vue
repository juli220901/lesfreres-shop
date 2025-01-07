<template>
    <div @click="handleOutsideClick">
        <title>Les Freres - Individuelle Perlenarmbänder & Schmuck</title>

        <div class="container">

            <h1 class=" center" style="text-align: center;">Produkte</h1>


            <div class="filterContainer" style="flex-direction: column;">

                <div style="justify-content: center; width: 100%; display: flex; margin-top: 50px;">
                    <div class="hover" @click="goToMainCat('Armband')"
                        style="margin-bottom: 20%; justify-content: center;align-items: center; width: 100%; display: flex;flex-direction: column;">
                        <img class="imgCategory" src="/images/produkte/2.jpeg" :placeholder="[390, 390]"
                            style="margin-right: 7px;" />
                        <h2>Ketten</h2>
                    </div>



                    <div class="hover" @click="goToMainCat('TShirt')"
                        style="margin-bottom: 20%; justify-content: center; align-items: center; width: 100%; display: flex;flex-direction: column;">
                        <img class="imgCategory" src="/images/produkte/1.jpeg" :placeholder="[390, 390]"
                            style="margin-left: 7px;" />
                        <h2>T-Shirts</h2>
                    </div>


                </div>


            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();


const goToMainCat = (mainCat) => {
    router.push({ path: `/product/` + mainCat });

};



</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.imgCategory {
    width: 60%;

    @media (max-width: 768px) {
        width: 92%;

    }
}

.hover {
    transition: all 0.3s ease;
    /* Sanfter Übergang */
}

.hover:hover {
    /* Leicht hellere Farbe */
    transform: scale(1.05);
    /* Leichtes Vergrößern */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    /* Subtiler Schatten */
}

.imgSmall {
    @media (max-width: 768px) {
        width: 100%;
        height: auto;
    }
}


.smallMarginTop {
    @media (max-width: 768px) {
        margin-top: 20px;
    }
}

.onlyMobile {
    display: none;

    @media (max-width: 768px) {
        display: flex;
    }
}

.center {
    width: 100%;
    display: flex;
    justify-content: center;
}

.center2 {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;

    /* ensures it is pushed to the bottom */
    @media (max-width: 768px) {
        display: block;
    }
}

.costContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;
}

.filterContainer {
    display: flex;
    justify-content: space-between;
    /* Teilt Platz zwischen Buttons und Slider */
    align-items: center;
    margin-bottom: 10px;
    width: 100%;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        /* Mobile: linksbündig */
        margin-left: 0px;
    }
}

.filterContainerTop {
    width: 100%;
    margin: 0px;
    margin-bottom: 5px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        /* Mobile: linksbündig */
        margin-left: 0px;
    }
}

.leftArrow {
    left: 0;
}

.rightArrow {
    right: 0;
}

.shoppingCartBtnContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    // margin-top: auto;

    @media (max-width: 768px) {
        margin-bottom: 5px;
    }
}



.horizontal p {
    margin: 0px;
}

.input {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 6px;
    margin-bottom: 6px;
    padding-left: 4px;
}

.input label {
    margin-right: 10px;
}

.container {
    padding: 20px;

    @media (max-width: 768px) {
        padding: 0px;
    }
}

.arrow-container {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: transparent;


    .arrow {
        background-color: transparent;
        border: none;
        opacity: 0.5;
        color: black;
        cursor: pointer;
        font-size: 24px;
    }

    .arrow:hover {
        opacity: 1;
        border-radius: 5px;
        border: 2px solid black;

        @media (max-width: 768px) {
            border: none;
        }
    }
}

.containerProduct {
    width: 100%;
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
}

.item-container {


    position: relative; // Hinzufügen
    overflow: hidden;

    background-color: style.$primary-color;
    border-radius: 5px;
    border: 2px solid black;
    height: auto;

    img {
        width: 100%;
        height: 80%;
        object-fit: cover;
        object-position: center;
    }

    @media (max-width: 768px) {
        width: 49%;
        /* Feste Breite von 49% */
        height: auto;
    }
}

.block {
    border-radius: 5px;
    border: 2px solid black;
    height: 20px;
    width: 20px;
    margin-left: 5px;
}

.sizeContainer {
    flex-direction: row;
    width: 100%;
    justify-content: center;
    display: none;

    @media (min-width: 769px) {
        display: flex;
    }
}

.slider-container {
    border-radius: 5px;
    border: 2px solid black;
    display: flex;
    align-items: center;
    margin-left: auto;
    margin-right: 50px;
    padding: 2px;
    background-color: white;
    /* Rechtsbündig ausgerichtet */
    //margin-right: 20px;

    @media (max-width: 768px) {
        display: none;
    }
}

.dropdown {
    margin-right: 10px;

    @media (max-width: 768px) {
        margin-bottom: 10px;
    }
}
</style>

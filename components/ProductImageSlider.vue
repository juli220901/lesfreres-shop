<template>
    <div class="left horizontal generellContainer">
        <div>
            <div class="arrow-container leftArrow" v-if="images.length > 1">
                <button @click="nextImage('left')" class="arrow">◄</button>
            </div>
            <div class="center">
                <NuxtImg @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd"
                    :src="`/images/produkte/${images[imageCount]}`" sizes="sm:100vw md:500px lg:500px" preload
                    fetchpriority="high" :alt="altText" class="image-container" format="webp" />
            </div>
            <div class="arrow-container rightArrow" v-if="images.length > 1">
                <button @click="nextImage('right')" class="arrow">►</button>
            </div>

            <div style="display: flex;align-items: center; justify-content: center; flex-wrap: wrap;"
                v-if="images.length > 1">
                <div v-for="(image, index) in images.slice(0, 5)" :key="index" style="margin: 5px;"
                    class="category-item hover" @click="showImage(index)">
                    <NuxtImg :src="`/images/produkte/${image}`" :alt="`Miniatur Produktvorschau ${altText}`"
                        sizes="100px" loading="lazy" class="image-container-small" format="webp" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    images: { type: Array, required: true },
    altText: { type: String, default: 'Produktbild' }
});

const imageCount = ref(0);
const touchStartX = ref(0);
const touchEndX = ref(0);

const showImage = (index) => {
    imageCount.value = index;
};

const handleTouchStart = (event) => {
    touchStartX.value = event.changedTouches[0].clientX;
};

const handleTouchMove = (event) => {
    touchEndX.value = event.changedTouches[0].clientX;
};

const handleTouchEnd = () => {
    const swipeDistance = touchEndX.value - touchStartX.value;
    const swipeThreshold = 50;
    if (Math.abs(swipeDistance) > swipeThreshold) {
        nextImage(swipeDistance > 0 ? 'left' : 'right');
    }
};

const nextImage = (direction) => {
    const imageCountLength = props.images.length;
    imageCount.value = direction === "left"
        ? (imageCount.value - 1 + imageCountLength) % imageCountLength
        : (imageCount.value + 1) % imageCountLength;
};
</script>

<style scoped lang="scss">
.horizontal {
    display: flex;
    flex-direction: row;
}

.center {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
}

.generellContainer {
    margin: 3%;
}

.category-item:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.category-item {
    width: 100px;
    height: 100px;
    cursor: pointer;
    transition: all 0.3s ease;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;
    }
}

.image-container-small {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 5px;
}

.left {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;

    img,
    .image-container {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
        border-radius: 10px;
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
            border: 1px solid #ccc;
            border-radius: 5px;
            background-color: white;

            @media (max-width: 768px) {
                border: none;
            }
        }
    }

    .image-container {
        width: 500px;
        max-width: 100%;
        border-radius: 10px;

        @media (max-width: 1024px) {
            width: 400px;
        }

        @media (max-width: 768px) {
            width: 100%;
            max-width: 320px;
        }
    }

    .leftArrow {
        left: 0;
    }

    .rightArrow {
        right: 0;
    }
}
</style>

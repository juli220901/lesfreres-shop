import { ref } from 'vue';

export const useColorGenerator = () => {
    const randomNumber1 = ref(0);
    const randomNumber2 = ref(0);
    const randomNumber3 = ref(0);

    const imageTop = ref(["cloudBlack.webp", "cloudGreen.webp", "cloudYellow.webp", "cloudBlue.webp"]);
    const imageMid = ref(["thunderBlack.webp", "thunderGreen.webp", "thunderYellow.webp", "thunderBlue.webp"]);
    const imageBotton = ref(["treeBlack.webp", "treeGreen.webp", "treeYellow.webp", "treeBlue.webp"]);

    const showColorway = ref(false);

    const generateRandomNumbers = () => {
        showColorway.value = true;
        randomNumber1.value = Math.floor(Math.random() * imageTop.value.length);
        randomNumber2.value = Math.floor(Math.random() * imageMid.value.length);
        randomNumber3.value = Math.floor(Math.random() * imageBotton.value.length);
    };

    const getColor = (string) => {
        if (!string) return "?";
        if (string.includes("Black")) return "Black";
        if (string.includes("Green")) return "Green";
        if (string.includes("Yellow")) return "Yellow";
        if (string.includes("Blue")) return "Blue";
        return "?";
    };

    return {
        randomNumber1, randomNumber2, randomNumber3,
        imageTop, imageMid, imageBotton,
        showColorway, generateRandomNumbers, getColor
    };
};

<template>
    <div>
        <div class="button-row-top">
            <div class="button-left">
                <button class="buttonClass" style="margin-right: 10px;">Perlen pro klick:
                    <select class="select" v-model="dotAmount">
                        <option class="select" v-for="number in 10" :key="number" :value="number">{{ number }}</option>
                    </select>
                </button>
                <button class="buttonClass">Löschen per klick</button>
            </div>

            <div class="button-rigth">
                <button class="buttonClass">
                    Länge:

                    <select class="select" v-model="dotAmount">
                        <option class="select" v-for="number in 10" :key="number" :value="number">{{ number }}</option>
                    </select>
                </button>

                <button class="buttonClass" style="margin-left: 10px; margin-right: opx;">Alles löschen</button>
            </div>

        </div>

    </div>
</template>
  
<script>
export default {
    data() {
        return {
            showDropdown: false,
            selectedOption: 'Wähle eine Option',
            // Weitere Daten...
        };
    },
    methods: {
        toggleDropdown() {
            this.showDropdown = !this.showDropdown;
        },
        selectOption(number) {
            this.selectedOption = number;
            this.showDropdown = false;
            // Setzen Sie hier den Wert von 'dotAmount', ähnlich wie Sie es mit v-model tun würden
            this.dotAmount = number;
        },
        deleteAll() {
            // Logik zum Löschen aller...
        },
        // Weitere Methoden...
    },
};
</script>
<style>
.select:focus {
    outline: none;
}

.buttonClass {
    border: 1px solid black;
    background-color: white;
    border-radius: 5px;
    /* Abgerundete Ecken */
    font-size: medium;
    height: 30px;
    color: black;

}

.button-left {
    width: 50%;
    height: 20px;
}

.button-rigth {
    width: 50%;
    height: 20px;
    text-align: right;
}

.button-row-top {
    width: 100%;
    height: auto;
    min-height: 30px;
    display: flex;
    margin-top: 10px;
}

.select {
    background-color: white;
    /* Weißer Hintergrund */
    color: black;
    /* Schwarzer Text */
    border: none;
    /* Kein Rand */
    appearance: none;
    /* Standard-Browser-Styling entfernen */
    -webkit-appearance: none;
    /* Speziell für WebKit-Browser */
    -moz-appearance: none;
    /* Speziell für Mozilla-Browser */
}

body {
    font-family: Times New Roman, serif;
    /* Standard-Schriftart */
    font-size: 16px;
    /* Standard-Schriftgröße */
}

button {
    font-family: inherit;
    /* Erbt die Schriftart des Elternelements */
    font-size: inherit;
    /* Erbt die Schriftgröße des Elternelements */
}

select {
    font-family: inherit;
    /* Erbt die Schriftart des Elternelements */
    font-size: inherit;
    /* Erbt die Schriftgröße des Elternelements */
}
</style>  
<template>
    <div>
        <title>Les Freres - Versand | Individuelle Ketten selbst gestalten</title>
        <div class="container">
            <h1>Versand</h1>
            <p style="margin-top: 10%;">Alle Pakete werden aus Baden-Württemberg, Deutschland verschickt. Die
                Versandkosten werden beim Checkout bestimmt.
            </p>
            <p>Sobald Ihre Artikel verschickt wurden, werden Sie per E-Mail benachrichtigt.
            </p>
            <p style="text-decoration: underline; font-weight: bold; margin-top: 30px;">Geschätzte Lieferzeiten:
            </p>
            <div class="table">
                <ul>
                    <li>Deutschland</li>
                    <li>Schweiz</li>
                    <li>Österreich</li>
                </ul>
                <ul>
                    <li>3-4 Tage</li>
                    <li>4-5 Tage</li>
                    <li>5 Tage</li>
                </ul>
            </div>
            <p style="margin-top: 10%;">Les Freres ist nicht verantwortlich für zusätzliche Kosten dieser Art. <br>
                Außerdem übernehmen wir nicht die Versandkosten für Rücksendungen, die aufgrund von unbezahlten
                Zoll-/Steuergebühren entstehen.
            </p>
            <p></p>
        </div>
    </div>
</template>


<style scoped lang="scss">
@use '~/style.scss' as style;

.table {
    display: flex;
    /* Aktiviert Flexbox */
    flex-direction: row;
    /* Legt die Hauptachse horizontal */
}

ul {
    list-style-type: none;
}

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
}

h1 {
    text-align: center;
}

h2 {
    color: black;
}

p {
    text-align: justify;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}
</style>
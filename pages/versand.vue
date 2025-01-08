<template>
    <div class="container">
        <title>Versandinformationen - Les Freres | Individuelle Ketten selbst gestalten</title>

        <h1>Versand</h1>

        <p class="info">
            Alle Pakete werden aus Baden-Württemberg, Deutschland verschickt. Die Versandkosten werden im Checkout
            basierend auf Ihrem Standort berechnet.
        </p>

        <p class="info">
            Ab einem Einkaufswert von 30€ ist der Versand kostenlos.
        </p>

        <h2 class="delivery-times">Geschätzte Lieferzeiten:</h2>

        <div class="table">
            <ul>
                <li><strong>Deutschland:</strong> 3-4 Tage</li>
                <li><strong>Schweiz:</strong> 4-5 Tage</li>
                <li><strong>Österreich:</strong> 5 Tage</li>
            </ul>
        </div>

        <p class="info">
            Bitte beachten Sie, dass Les Freres keine Verantwortung für zusätzliche Kosten wie Zoll- oder Steuergebühren
            übernimmt.
            Wir übernehmen auch keine Versandkosten für Rücksendungen, die durch unbezahlte Zoll-/Steuergebühren
            entstehen.
        </p>
    </div>
</template>

<script setup>
import { useHead } from 'nuxt/app';

// SEO-Optimierung für die Seite
useHead({
    title: 'Versandinformationen - Les Freres | Individuelle Ketten selbst gestalten',
    meta: [
        {
            name: 'description',
            content:
                'Erfahren Sie alles über den Versand bei Les Freres. Lesen Sie unsere geschätzten Lieferzeiten für Deutschland, Schweiz und Österreich. Versandinformationen für Ihren Einkauf.',
        },
        {
            name: 'keywords',
            content: 'Versandinformationen, Les Freres, Lieferzeiten, Versandkosten, Zollgebühren, Rücksendungen',
        },
    ],
});
</script>

<style scoped lang="scss">
.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    min-height: 75vh;
}

h1 {
    text-align: center;
    margin-bottom: 20px;
    font-size: 2rem;
}

h2 {
    color: black;
    margin-top: 30px;
    font-size: 1.5rem;
    text-decoration: underline;
}

.info {
    margin-top: 20px;
    text-align: justify;
    line-height: 1.6;
}

.table {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    margin-top: 20px;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: #f9f9f9;
}

ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
    line-height: 1.8;
}

ul li {
    margin-bottom: 10px;
    font-size: 1rem;
}

@media (min-width: 768px) {
    .table {
        flex-direction: row;
    }

    ul {
        width: 45%;
    }
}
</style>

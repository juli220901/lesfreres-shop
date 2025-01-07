<template>
    <div>
        <div class="container">
            <!-- Hauptüberschrift -->
            <h1>Willkommen bei Les Freres</h1>

            <p class="background-color">
                Im Herzen von Les Freres pulsiert die Begeisterung für einzigartigen Schmuck, der Geschichten
                erzählt und Persönlichkeit unterstreicht. Uns treibt die Idee an, dass jeder die Freiheit haben sollte,
                seine eigene Ästhetik zu erkunden und zu definieren. Aus diesem Grund haben wir eine Plattform
                geschaffen, die es Ihnen ermöglicht, Schmuckstücke zu gestalten, die so lebendig und vielseitig sind wie
                Ihr Leben selbst. Unsere Kollektionen sind mehr als nur Accessoires; sie sind Begleiter für jeden Tag
                und jede Gelegenheit, handgefertigt mit Liebe und Sorgfalt in Deutschland.
            </p>

            <!-- Sektion: Vision -->
            <h2>Unsere Vision</h2>
            <p class="background-color">
                In einer schnelllebigen Welt fällt es vielen immer schwieriger, Individualität zu
                zeigen und sich visuell auszudrücken. Dabei sollte jeder die Möglichkeit haben, auch leicht von zuhause
                aus kreativ zu
                werden. Dies ist jedoch normalerweise mit allerlei Aufwand und nerviger Vorbereitung verbunden. Wir
                wollen dies ändern und unseren Kunden möglichst viel individuelle Entscheidungsfreiheit bieten.
                Somit sollen Kreativität und Mode besser zum Ausdruck gebracht werden. Im Laufe der Zeit ist das Ziel,
                ein
                immer größeres Sortiment aufzubauen. Dabei soll auch das Feedback der Kunden berücksichtigt werden, und
                die Aufnahme neuer Perlen kann gerne über das Kontaktformular angeregt werden.
            </p>

            <!-- Sektion: Versprechen -->
            <h2>Unser Versprechen</h2>
            <p class="background-color">
                Bei Les Freres steht die Freude am Selbstausdruck im Mittelpunkt. Wir setzen auf
                Nachhaltigkeit, Transparenz und eine enge Gemeinschaft von Schmuckbegeisterten. Unser Versprechen ist
                es, Ihnen
                nicht nur Schmuck, sondern ein Stück Lebensfreude zu liefern. Tauchen Sie ein in die Welt der Perlen und
                gestalten Sie mit uns Schmuck, der so einzigartig ist wie Ihr Fingerabdruck.
            </p>

            <!-- Footer -->
            <footer class="footer">
                <p>&copy; 2024 Les Freres. Entdecken Sie mit uns die Kunst des Möglichen.</p>
            </footer>
        </div>
    </div>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';

useHead({
    title: 'Über Uns | Les Freres - Individuelle Schmuckgestaltung',
    meta: [
        {
            name: 'description',
            content:
                'Erfahren Sie mehr über Les Freres, Ihre Plattform für handgefertigten, individuellen Schmuck. Unsere Vision, unser Versprechen und unsere Geschichte.',
        },
        {
            name: 'keywords',
            content: 'Les Freres, Über Uns, Schmuckgestaltung, Handgefertigt, Nachhaltigkeit',
        },
    ],
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

// Beibehaltung der alten Schriftart
.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    /* Alte Schriftarten */
}

h1,
h2 {
    text-align: center;
    color: #333;
    margin-bottom: 20px;

}

p {
    text-align: justify;
    line-height: 1.6;
    color: #555;
    /* Lesefreundlicher Farbton */
}

.background-color {
    background-color: #f9f9f9;
    padding: 10px;
    border-radius: 5px;
    /* Abgerundete Ecken für ein moderneres Design */
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
    color: #888;
}
</style>
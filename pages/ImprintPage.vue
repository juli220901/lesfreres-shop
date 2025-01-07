<template>
    <div class="container">
        <title>Les Freres - Imprint | Individuelle Ketten selbst gestalten</title>

        <h1>Imprint</h1>
        <p style="margin-top: 100px;">Angaben gemäß § 5 TMG</p>
        <p><a href="mailto:support@lesfreres.de">support@lesfreres.de</a></p>
        <p>Les Freres</p>
        <p>[Straße und Hausnummer]</p>
        <p class="spaceBottom2">[PLZ] [Ort]</p>


        <p class="spaceBottom">Geschäftsführer Julius Großmann</p>

        <p>
            Plattform der EU-Kommission zur Online-Streitbeilegung:
            <a href="http://ec.europa.eu/consumers/odr" target="_blank"
                rel="noopener noreferrer">http://ec.europa.eu/consumers/odr</a>
        </p>
        <p>Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder
            verpflichtet noch bereit.</p>
    </div>
</template>

<style scoped lang="scss">
@use '~/style.scss' as style;

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
}

h1 {
    text-align: center;
}

a {
    color: black;
    text-decoration: underline;
}

p {
    text-align: justify;
    margin-bottom: 15px;
    /* Füge einen Abstand zwischen den Paragraphen hinzu, falls nötig */
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}

.spaceBottom {
    margin-bottom: 35px;
}

.spaceBottom2 {
    margin-bottom: 50px;
}
</style>
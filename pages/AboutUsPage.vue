<template>
    <div>
        <title>Über Uns</title>
        <div class="container">
            <h1>Willkommen bei Les Freres</h1>

            <p class="background-color">Im Herzen von Les Freres pulsiert die Begeisterung für einzigartigen Schmuck,
                der Geschichten
                erzählt und Persönlichkeit unterstreicht. Uns treibt die Idee an, dass jeder die Freiheit haben sollte,
                seine eigene Ästhetik zu erkunden und zu definieren. Aus diesem Grund haben wir eine Plattform
                geschaffen, die es Ihnen ermöglicht, Schmuckstücke zu gestalten, die so lebendig und vielseitig sind wie
                Ihr Leben selbst. Unsere Kollektionen sind mehr als nur Accessoires; sie sind Begleiter für jeden Tag
                und jede Gelegenheit, handgefertigt mit Liebe und Sorgfalt in Deutschland.</p>

            <h2>Unsere Vision</h2>
            <p class="background-color">In einer schnelllebigen Welt fällt es vielen immer schwieriger Individualität zu
                zeigen und sich
                visual auszudrücken. Dabei sollte jeder die Möglichkeit haben auch leicht von Zuhause aus kreativ zu
                werden. Dies ist jedoch normalerweise mit allerlei Aufwand verbunden und nerviger Vorbereitung. Wir
                wollen dies brechen und unseren Kunden möglichst viel Individuelle entscheidungsfreiheit bieten.
                Somit soll kreativität und mode besser zum Ausdruck gebracht werden. Im Laufe der Zeit ist das Ziel ein
                immer größeres Sortiment aufzubauen. Dabei soll auch das Feedback der Kunden berücksichtigt werden und
                die Aufnahme neuer Perlen kann gerne über das Kontaktformular angeregt werden.</p>

            <!--<h2>Die Menschen hinter den Kulissen</h2>
            <div class="team-member">
                <img src="/images/perlen/blau.png" alt="Mitarbeiter 1">
                <h3>Lena Kraft</h3>
                <p>Gründergeist und Designvirtuosin, Lena ist die treibende Kraft hinter unseren innovativen Kreationen.
                    Ihre Vision: Schmuck, der Freude bereitet und Persönlichkeiten zum Strahlen bringt.</p>
            </div>
             Weitere Teammitglieder hinzufügen -->

            <h2>Unser Versprechen</h2>
            <p class="background-color">Bei Les Freres steht die Freude am Selbstausdruck im Mittelpunkt. Wir setzen auf
                Nachhaltigkeit,
                Transparenz und eine enge Gemeinschaft von Schmuckbegeisterten. Unser Versprechen ist es, Ihnen
                nicht
                nur Schmuck, sondern ein Stück Lebensfreude zu liefern. Tauchen Sie ein in die Welt der Perlen und
                gestalten Sie mit uns Schmuck, der so einzigartig ist wie Ihr Fingerabdruck.</p>

            <div class="footer">
                <p>&copy; 2024 Les Freres. Entdecken Sie mit uns die Kunst des Möglichen.</p>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
@import '~/style.scss';

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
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

.team-member {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.team-member img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    margin-right: 20px;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}
</style>

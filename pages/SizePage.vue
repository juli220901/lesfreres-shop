<template>
    <div>
        <title>Über Uns</title>
        <div class="container">
            <h1>Willkommen bei Perlenglanz Unikate</h1>

            <p>Im Herzen von Perlenglanz Unikate pulsiert die Begeisterung für einzigartigen Schmuck, der Geschichten
                erzählt und Persönlichkeit unterstreicht. Uns treibt die Idee an, dass jeder die Freiheit haben sollte,
                seine eigene Ästhetik zu erkunden und zu definieren. Aus diesem Grund haben wir eine Plattform
                geschaffen, die es Ihnen ermöglicht, Schmuckstücke zu gestalten, die so lebendig und vielseitig sind wie
                Ihr Leben selbst. Unsere Kollektionen sind mehr als nur Accessoires; sie sind Begleiter für jeden Tag
                und jede Gelegenheit, handgefertigt mit Liebe und Sorgfalt in Deutschland.</p>

            <h2>Wie alles begann</h2>
            <p>Von den bescheidenen Anfängen in einem kleinen Atelier bis hin zum pulsierenden Online-Shop von heute,
                unsere Reise ist eine Geschichte von Leidenschaft, Kreativität und dem unermüdlichen Streben, die
                Grenzen des traditionellen Schmuckdesigns zu überschreiten. Die Faszination für das Handwerk und der
                Wunsch, individuellen Ausdruck zu fördern, sind das Herzstück von Perlenglanz Unikate und treiben uns
                täglich an, die Welt ein bisschen bunter und persönlicher zu gestalten.</p>

            <!--<h2>Die Menschen hinter den Kulissen</h2>
            <div class="team-member">
                <img src="/images/perlen/blau.png" alt="Mitarbeiter 1">
                <h3>Lena Kraft</h3>
                <p>Gründergeist und Designvirtuosin, Lena ist die treibende Kraft hinter unseren innovativen Kreationen.
                    Ihre Vision: Schmuck, der Freude bereitet und Persönlichkeiten zum Strahlen bringt.</p>
            </div>
             Weitere Teammitglieder hinzufügen -->

            <h2>Unser Versprechen</h2>
            <p>Bei Perlenglanz Unikate steht die Freude am Selbstausdruck im Mittelpunkt. Wir setzen auf Nachhaltigkeit,
                Transparenz und eine enge Gemeinschaft von Schmuckbegeisterten. Unser Versprechen ist es, Ihnen nicht
                nur Schmuck, sondern ein Stück Lebensfreude zu liefern. Tauchen Sie ein in die Welt der Perlen und
                gestalten Sie mit uns Schmuck, der so einzigartig ist wie Ihr Fingerabdruck.</p>

            <div class="footer">
                <p>&copy; 2024 Perlenglanz Unikate. Entdecken Sie mit uns die Kunst des Möglichen.</p>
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

<template>
    <div>
        <title>Über Uns</title>
        <div class="container">
            <h1>Über [Ihr Firmenname]</h1>

            <p>[Ein einleitender Absatz, der Ihr Unternehmen oder Ihre Organisation beschreibt].</p>

            <h2>Unsere Geschichte</h2>
            <p>[Ein Absatz über die Geschichte Ihres Unternehmens, wichtige Meilensteine und Entwicklungen].</p>

            <h2>Unser Team</h2>
            <div class="team-member">
                <!-- image -->
                <h3>Mitarbeiter 1</h3>
                <p>[Beschreibung der Rolle und des Beitrags des Mitarbeiters].</p>
            </div>
            <!-- Weitere Teammitglieder hinzufügen -->

            <h2>Unsere Vision und Mission</h2>
            <p>[Ein Absatz, der Ihre Vision und Mission beschreibt].</p>

            <div class="footer">
                <p>&copy; [Jahr] [Ihr Firmenname]. Alle Rechte vorbehalten.</p>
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

h1 {
    text-align: center;
}

h2 {
    color: #333;
}

.p {
    text-align: justify;
}

.team-member {
    margin-bottom: 20px;
}

.team-member img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}
</style>
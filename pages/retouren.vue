<template>
    <div class="container">
        <h1>Rücksendungen</h1>
        <div class="content">
            <h4>Rücksendungen:</h4>
            <p>
                Alle Artikel können innerhalb von 14 Tagen nach Ankunft zurückgesendet werden. Zurückgesendete Waren
                müssen sich in ihrem ursprünglichen Zustand befinden und dürfen nicht beschädigt und/oder benutzt
                sein. Leider können wir keine Rückerstattungen für Artikel ausstellen, die bei Ankunft in unserer
                Rücksendeabteilung beschädigt oder benutzt sind.
            </p>
            <p>
                Wir empfehlen für Ihre Rücksendung den DHL Premium Versand zu nutzen. Wir übernehmen keine
                Versandkosten oder Steuergebühren, die mit Rücksendungen jeglicher Art verbunden sind.
                Bitte folgen Sie für Rücksendungen jeglicher Art den Anweisungen auf
                <a href="/documents/returnForm.pdf" download="Rücksendeformular.pdf" class="download-link">
                    unserem Rücksendeformular
                </a>.
            </p>
        </div>
    </div>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';

useHead({
    title: 'Rückgabe | Les Freres - Individuelle Ketten selbst gestalten',
    meta: [
        {
            name: 'description',
            content:
                'Erfahren Sie alles über unsere Rückgabebedingungen bei Les Freres. Rücksendungen innerhalb von 14 Tagen möglich. Rücksendeformular hier herunterladen.',
        },
        {
            name: 'keywords',
            content: 'Rückgabe, Rücksendungen, Les Freres, Schmuck Rücksendung, Rücksendeformular, Rückgaberecht',
        },
    ],
});
</script>

<style scoped lang="scss">
.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    max-width: 800px;
}

h1 {
    text-align: center;
    margin-bottom: 20px;
}

.content {
    margin-top: 20px;
}

h4 {
    margin-top: 20px;
    font-size: 1.2rem;
}

p {
    text-align: justify;
    margin: 10px 0;
    line-height: 1.6;
}

.download-link {
    text-decoration: underline;
    font-weight: bold;
    color: #007bff;
}

.download-link:hover {
    color: #0056b3;
}
</style>
<template>
    <TextPageLayout title="Rücksendungen">
        <div class="content">
            <h4>Rücksendungen:</h4>
            <p>
                Alle Artikel können innerhalb von 14 Tagen nach Ankunft zurückgesendet werden. Zurückgesendete Waren
                müssen sich in ihrem ursprünglichen Zustand befinden und dürfen nicht beschädigt und/oder benutzt
                sein. Leider können wir keine Rückerstattungen für Artikel ausstellen, die bei Ankunft in unserer
                Rücksendeabteilung beschädigt oder benutzt sind.
            </p>
            <p>
                <strong>Ausschluss des Widerrufsrechts für personalisierte Ketten:</strong><br>
                Bitte beachten Sie, dass das gesetzliche Widerrufsrecht gemäß § 312g Abs. 2 Nr. 1 BGB für Waren
                ausgeschlossen ist, die nach Kundenspezifikation angefertigt werden oder eindeutig auf die persönlichen
                Bedürfnisse zugeschnitten sind. Da alle unsere Ketten individuell über unseren Online-Editor "Perle für
                Perle" nach Ihren Vorgaben zusammengestellt und für Sie montiert werden, ist eine Rückgabe oder ein
                Umtausch wegen Nichtgefallen bei diesen Artikeln ausgeschlossen. Sollte Ihre Kette jedoch einen Mangel
                aufweisen, greifen selbstverständlich Ihre gesetzlichen Gewährleistungsrechte.
            </p>
            <p>
                Wir empfehlen für Ihre Rücksendung (für nicht-personalisierte Artikel) den DHL Premium Versand zu
                nutzen. Wir übernehmen keine
                Versandkosten oder Steuergebühren, die mit Rücksendungen jeglicher Art verbunden sind.
                Bitte folgen Sie für Rücksendungen jeglicher Art den Anweisungen auf
                <a href="/documents/returnForm.pdf" download="Rücksendeformular.pdf" class="download-link">
                    unserem Rücksendeformular
                </a>.
            </p>
        </div>
    </TextPageLayout>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';
import TextPageLayout from '~/components/TextPageLayout.vue';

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
.content {
    margin-top: 20px;
}

h4 {
    margin-top: 20px;
    font-size: 1.2rem;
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
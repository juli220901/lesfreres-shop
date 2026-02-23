<template>
  <TextPageLayout title="Impressum">
    <p style="margin-top: 100px;">Angaben gemäß § 5 TMG</p>
        <p><a href="mailto:support@lesfreres.de">support@lesfreres.de</a></p>
        <p>Les Freres</p>
        <p>[Straße und Hausnummer]</p>
        <p class="spaceBottom2">[PLZ] [Ort]</p>

        <p class="spaceBottom">Geschäftsführer Julius Großmann</p>

        <p>
            Plattform der EU-Kommission zur Online-Streitbeilegung:
            <a href="http://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
                http://ec.europa.eu/consumers/odr
            </a>
        </p>
        <p>
            Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
        </p>
  </TextPageLayout>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';
import TextPageLayout from '~/components/TextPageLayout.vue';

useHead({
    title: 'Impressum | Les Freres - Individuelle Ketten selbst gestalten',
    meta: [
        {
            name: 'description',
            content:
                'Erfahren Sie mehr über die rechtlichen Angaben zu Les Freres, inklusive der Kontaktinformationen gemäß § 5 TMG. Verantwortlich: Julius Großmann.',
        },
        {
            name: 'keywords',
            content:
                'Impressum, Les Freres, rechtliche Angaben, Geschäftsführer Julius Großmann, Kontakt, Online-Streitbeilegung',
        },
    ],
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.spaceBottom {
    margin-bottom: 35px;
}

.spaceBottom2 {
    margin-bottom: 50px;
}
</style>
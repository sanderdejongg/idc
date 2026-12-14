<script setup lang="ts">
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';

const topics = [
  {
    n: '01',
    title: 'Onze focus',
    text: 'De industriële sector: productielocaties, havens en infrastructuur. Elke klus begint met een locatie-inspectie van hoogte, bereikbaarheid, waterafvoer, omgeving en veiligheidszones. Daarna leggen we het plan vast en werken we volgens uw eigen procedures.',
  },
  {
    n: '02',
    title: 'Vergunning en certificering',
    text: 'Onze vluchten worden uitgevoerd met vergunning van de ILT en onze piloten zijn EASA-gecertificeerd. Dat betekent vaste procedures, aantoonbare bevoegdheid van de piloot en een risicobeoordeling per locatie: de basis om op een industrieterrein of in een haven te mogen werken.',
  },
  {
    n: '03',
    title: 'Heel Nederland',
    text: 'Wij werken vanuit Groningen door het hele land en zijn bereikbaar voor spoedopdrachten wanneer een schip of een productielijn niet kan wachten.',
  },
];

const commitments = [
  'Vluchten onder ILT-vergunning',
  'EASA-gecertificeerde piloten',
  'Locatie-inspectie vóór elke opdracht',
  'Werken volgens uw veiligheidsprocedures',
  'Rapportage met beeld voor en na',
];
</script>

<template>
  <main>
    <PageHero kicker="Over ons" title="Vanuit Groningen, de hele industrie in" />

    <section class="story">
      <div class="story-copy" v-reveal>
        <h2>Over ons</h2>
        <p>
          Industrial Drone Cleaning is opgericht door Rogier Verhagen en Yorrick Kuipers. Wij zijn
          beiden al jaren actief in de industrie als Rope Access Technicians. In die jaren hebben we
          op de hoogste en meest uiteenlopende locaties gewerkt: van het inspecteren van
          installaties en het vervangen van onderdelen tot het reinigen van gevels en constructies.
        </p>
        <p>
          Werken op hoogte brengt altijd risico's met zich mee, hoe ervaren je ook bent. Juist die
          ervaring zette ons aan het denken: kan dit veiliger? Het antwoord vonden we in drones. Met
          een drone voeren we het werk uit zonder dat een mens zich aan een touw hoeft te hangen of
          op een steiger of hoogwerker hoeft te staan.
        </p>
        <p>
          Wij weten dus precies wat het werk inhoudt, waar de knelpunten zitten en waar de risico's
          liggen. Die praktijkkennis nemen we mee in elke opdracht. Zo combineren we vakmanschap uit
          de rope access met de nieuwste dronetechnieken, voor een veilige, efficiënte en grondige
          reiniging.
        </p>
        <p>
          Veiligheid, kwaliteit en een heldere werkwijze staan bij ons voorop. Benieuwd wat wij voor
          uw project kunnen betekenen?
          <router-link to="/contact" class="inline-link"
            >Neem gerust contact met ons op.</router-link
          >
        </p>
        <div class="signature">
          <strong>Rogier Verhagen &amp; Yorrick Kuipers</strong>
          <span>Oprichters, Industrial Drone Cleaning</span>
        </div>
      </div>

      <aside class="story-side">
        <Blueprint class="commitments" v-reveal="0.1">
          <h3>Vaste afspraken</h3>
          <div class="list">
            <div v-for="(item, i) in commitments" :key="item" class="item">
              <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ item }}</span>
            </div>
          </div>
        </Blueprint>
      </aside>
    </section>

    <section class="topics">
      <div v-for="(topic, i) in topics" :key="topic.n" class="topic" v-reveal="i * 0.06">
        <div class="index">{{ topic.n }}</div>
        <h2>{{ topic.title }}</h2>
        <p>{{ topic.text }}</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.story {
  padding: 48px 48px 40px;
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 48px;
  align-items: start;
}
.story h2 {
  font-family: var(--font-heading);
  font-size: 36px;
  line-height: 1.05;
  text-transform: uppercase;
  margin: 0 0 14px;
}
.story p {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-neutral-800);
  margin: 0 0 12px;
  max-width: 68ch;
}
.inline-link {
  color: var(--color-accent-700);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.signature {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--color-divider);
  display: grid;
  gap: 2px;
}
.signature strong {
  font-family: var(--font-heading);
  font-size: 19px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.signature span {
  font-size: 14px;
  color: var(--color-neutral-800);
}

.story-side {
  display: grid;
  gap: 24px;
}
.commitments {
  padding: 20px 22px;
}
.commitments h3 {
  font-family: var(--font-heading);
  font-size: 20px;
  text-transform: uppercase;
  margin: 0 0 12px;
}
.list {
  display: grid;
  gap: 8px;
  font-size: 15px;
  line-height: 1.45;
}
.item {
  display: flex;
  gap: 12px;
}
.item .n {
  font-family: var(--font-heading);
  color: var(--color-accent-700);
}

.topics {
  padding: 0 48px 56px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}
.topic {
  padding-top: 18px;
  border-top: 1px solid var(--color-divider);
}
.index {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
  color: var(--color-accent-700);
}
.topic h2 {
  font-family: var(--font-heading);
  font-size: 22px;
  text-transform: uppercase;
  line-height: 1.05;
  margin: 6px 0 8px;
}
.topic p {
  font-size: 15px;
  line-height: 1.55;
  color: var(--color-neutral-800);
  margin: 0;
}

@media (max-width: 900px) {
  .story,
  .topics {
    padding-left: 24px;
    padding-right: 24px;
    grid-template-columns: 1fr;
  }
  .story {
    padding-top: 36px;
    gap: 28px;
  }
  .topics {
    gap: 20px;
    padding-bottom: 40px;
  }
}
</style>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';

type RequestType = 'inspectie' | 'demo';

const requestTypes: Record<RequestType, string> = {
  inspectie: 'Inspectie aanvragen',
  demo: 'Demo aanvragen',
};

const route = useRoute();

const form = reactive({
  type: 'inspectie' as RequestType,
  naam: '',
  bedrijf: '',
  email: '',
  locatie: '',
});

watch(
  () => route.query.type,
  (type) => {
    form.type = type === 'demo' ? 'demo' : 'inspectie';
  },
  { immediate: true },
);

const sent = ref(false);

function submitForm() {
  const body = [
    `Soort aanvraag: ${requestTypes[form.type]}`,
    `Naam: ${form.naam}`,
    `Bedrijf: ${form.bedrijf}`,
    `E-mail: ${form.email}`,
    `Locatie en object: ${form.locatie}`,
  ].join('\n');
  const mailto = `mailto:industrialdronecleaning@gmail.com?subject=${encodeURIComponent(
    requestTypes[form.type],
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  sent.value = true;
}
</script>

<template>
  <main>
    <PageHero
      kicker="Contact"
      title="Inspectie of demo aanvragen"
      lead="No cure, no pay: bent u niet tevreden met het resultaat, dan betaalt u niet. Vraag een inspectie of een demonstratie aan en wij nemen contact op voor een locatiebezoek."
    />

    <section class="contact">
      <Blueprint class="form-card" v-reveal>
        <form class="form" @submit.prevent="submitForm">
          <div class="field">
            <label for="c-type">Soort aanvraag</label>
            <select id="c-type" v-model="form.type" class="input">
              <option v-for="(label, value) in requestTypes" :key="value" :value="value">
                {{ label }}
              </option>
            </select>
          </div>
          <div class="field">
            <label for="c-naam">Naam</label>
            <input
              id="c-naam"
              v-model="form.naam"
              class="input"
              type="text"
              placeholder="Uw naam"
              required
            />
          </div>
          <div class="field">
            <label for="c-bedrijf">Bedrijf</label>
            <input
              id="c-bedrijf"
              v-model="form.bedrijf"
              class="input"
              type="text"
              placeholder="Bedrijfsnaam"
            />
          </div>
          <div class="field">
            <label for="c-mail">E-mail</label>
            <input
              id="c-mail"
              v-model="form.email"
              class="input"
              type="email"
              placeholder="naam@bedrijf.nl"
              required
            />
          </div>
          <div class="field">
            <label for="c-locatie">Locatie en object</label>
            <input
              id="c-locatie"
              v-model="form.locatie"
              class="input"
              type="text"
              placeholder="bv. hal 3, Eemshaven — gevel 18 m"
            />
          </div>
          <button type="submit" class="btn btn-cta">Aanvraag versturen</button>
          <p class="guarantee">No cure, no pay</p>
          <p v-if="sent" class="confirm">
            Uw mailclient wordt geopend om de aanvraag te versturen.
          </p>
        </form>
      </Blueprint>

      <div class="direct" v-reveal="0.08">
        <h2>Direct contact</h2>
        <div class="rows">
          <div>
            <span class="label">Telefoon</span>
            <a href="tel:+31634001338">06 34 00 13 38</a>
          </div>
          <div>
            <span class="label">E-mail</span>
            <a href="mailto:industrialdronecleaning@gmail.com">industrialdronecleaning@gmail.com</a>
          </div>
          <div>
            <span class="label">Standplaats</span>
            Groningen — werkgebied heel Nederland
          </div>
        </div>
        <p class="hint">
          Stuur bij je aanvraag zo mogelijk een foto van het object en de hoogte mee; dan kunnen wij
          vaak al voor het locatiebezoek een indicatie geven.
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.contact {
  padding: 64px 48px;
  display: grid;
  grid-template-columns: 6fr 6fr;
  gap: 56px;
  align-items: start;
}

.form-card {
  padding: 28px;
}
.form {
  display: grid;
  gap: 16px;
}
.btn-cta {
  background: var(--color-accent-2);
  color: #fff;
  align-self: start;
}
.guarantee {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-700);
  margin: -4px 0 0;
}
.confirm {
  font-size: 14px;
  color: var(--color-accent-700);
  margin: 0;
}

.direct h2 {
  font-family: var(--font-heading);
  font-size: 30px;
  text-transform: uppercase;
  margin: 0 0 16px;
}
.rows {
  display: grid;
  gap: 14px;
  font-size: 17px;
  line-height: 1.5;
}
.label {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-700);
  display: block;
}
.hint {
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-neutral-800);
  margin: 24px 0 0;
  max-width: 44ch;
}

@media (max-width: 900px) {
  .contact {
    padding-left: 24px;
    padding-right: 24px;
    grid-template-columns: 1fr;
  }
}
</style>

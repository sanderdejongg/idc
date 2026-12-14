<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';
import { useI18n } from '../i18n';

const { t } = useI18n();

type RequestType = 'inspectie' | 'demo';
const requestTypeOptions: RequestType[] = ['inspectie', 'demo'];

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
  const { fields, requestTypeLabel, requestTypes } = t.value.contact;
  const subject = requestTypes[form.type];
  const body = [
    `${requestTypeLabel}: ${subject}`,
    `${fields.naam.label}: ${form.naam}`,
    `${fields.bedrijf.label}: ${form.bedrijf}`,
    `${fields.email.label}: ${form.email}`,
    `${fields.locatie.label}: ${form.locatie}`,
  ].join('\n');
  const mailto = `mailto:industrialdronecleaning@gmail.com?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  sent.value = true;
}
</script>

<template>
  <main>
    <PageHero :kicker="t.contact.kicker" :title="t.contact.title" :lead="t.contact.lead" />

    <section class="contact">
      <Blueprint class="form-card" v-reveal>
        <form class="form" @submit.prevent="submitForm">
          <div class="field">
            <label for="c-type">{{ t.contact.requestTypeLabel }}</label>
            <select id="c-type" v-model="form.type" class="input">
              <option v-for="value in requestTypeOptions" :key="value" :value="value">
                {{ t.contact.requestTypes[value] }}
              </option>
            </select>
          </div>
          <div class="field">
            <label for="c-naam">{{ t.contact.fields.naam.label }}</label>
            <input
              id="c-naam"
              v-model="form.naam"
              class="input"
              type="text"
              :placeholder="t.contact.fields.naam.placeholder"
              required
            />
          </div>
          <div class="field">
            <label for="c-bedrijf">{{ t.contact.fields.bedrijf.label }}</label>
            <input
              id="c-bedrijf"
              v-model="form.bedrijf"
              class="input"
              type="text"
              :placeholder="t.contact.fields.bedrijf.placeholder"
            />
          </div>
          <div class="field">
            <label for="c-mail">{{ t.contact.fields.email.label }}</label>
            <input
              id="c-mail"
              v-model="form.email"
              class="input"
              type="email"
              :placeholder="t.contact.fields.email.placeholder"
              required
            />
          </div>
          <div class="field">
            <label for="c-locatie">{{ t.contact.fields.locatie.label }}</label>
            <input
              id="c-locatie"
              v-model="form.locatie"
              class="input"
              type="text"
              :placeholder="t.contact.fields.locatie.placeholder"
            />
          </div>
          <button type="submit" class="btn btn-cta">{{ t.contact.submit }}</button>
          <p class="guarantee">{{ t.contact.guarantee }}</p>
          <p v-if="sent" class="confirm">{{ t.contact.confirm }}</p>
        </form>
      </Blueprint>

      <div class="direct" v-reveal="0.08">
        <h2>{{ t.contact.directTitle }}</h2>
        <div class="rows">
          <div>
            <span class="label">{{ t.contact.phoneLabel }}</span>
            <a href="tel:+31634001338">{{ t.phone }}</a>
          </div>
          <div>
            <span class="label">{{ t.contact.emailLabel }}</span>
            <a href="mailto:industrialdronecleaning@gmail.com">industrialdronecleaning@gmail.com</a>
          </div>
          <div>
            <span class="label">{{ t.contact.baseLabel }}</span>
            {{ t.contact.base }}
          </div>
        </div>
        <p class="hint">{{ t.contact.hint }}</p>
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

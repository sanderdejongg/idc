<script setup lang="ts">
import { computed } from 'vue';
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';
import { useI18n } from '../i18n';

const { t } = useI18n();

const stepStyles = [
  { kickerColor: 'var(--color-accent-700)' },
  { kickerColor: 'var(--color-accent-2-700)' },
  { kickerColor: 'var(--color-accent-700)', bigLarge: true },
];

const steps = computed(() =>
  t.value.kosten.steps.map((step, i) => ({ ...step, ...stepStyles[i] })),
);
</script>

<template>
  <main>
    <PageHero
      :kicker="t.kosten.kicker"
      :title="t.kosten.title"
      :lead="t.kosten.lead"
      lead-max-width="58ch"
    />

    <section class="pricing">
      <div class="grid">
        <Blueprint v-for="(step, i) in steps" :key="i" v-reveal="i * 0.08" class="card">
          <div class="kicker" :style="{ color: step.kickerColor }">{{ step.kicker }}</div>
          <h2>{{ step.title }}</h2>
          <div class="big" :class="{ large: step.bigLarge }">{{ step.big }}</div>
          <p>{{ step.text }}</p>
        </Blueprint>
      </div>

      <Blueprint class="note" v-reveal>
        <p>{{ t.kosten.note }}</p>
        <div class="note-actions">
          <router-link to="/contact" class="btn btn-cta">{{ t.kosten.cta }}</router-link>
          <router-link
            :to="{ path: '/contact', query: { type: 'demo' } }"
            class="btn btn-secondary"
          >
            {{ t.kosten.ctaDemo }}
          </router-link>
        </div>
      </Blueprint>
    </section>
  </main>
</template>

<style scoped>
.pricing {
  padding: 64px 48px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}
.card {
  padding: 26px;
}
.kicker {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
}
.card h2 {
  font-family: var(--font-heading);
  font-size: 30px;
  text-transform: uppercase;
  margin: 8px 0 6px;
}
.big {
  font-family: var(--font-heading);
  font-size: 40px;
  line-height: 1.1;
}
.big.large {
  font-size: 44px;
}
.card p {
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-neutral-800);
  margin: 10px 0 0;
}

.note {
  margin-top: 40px;
  padding: 26px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}
.note p {
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
  max-width: 62ch;
  color: var(--color-neutral-800);
}
.note-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.btn-cta {
  background: var(--color-accent-2);
  color: #fff;
}

@media (max-width: 900px) {
  .pricing {
    padding-left: 24px;
    padding-right: 24px;
  }
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>

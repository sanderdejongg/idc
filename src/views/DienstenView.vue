<script setup lang="ts">
import { computed } from 'vue';
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';
import { useI18n } from '../i18n';

const { t } = useI18n();

const services = computed(() =>
  t.value.diensten.services.map((service, i, all) => ({
    ...service,
    n: String(i + 1).padStart(2, '0'),
    wide: i === all.length - 1,
  })),
);
</script>

<template>
  <main>
    <PageHero
      :kicker="t.diensten.kicker"
      :title="t.diensten.title"
      title-max-width="24ch"
      :lead="t.diensten.lead"
    />

    <section class="services">
      <div class="grid">
        <Blueprint
          v-for="(service, i) in services"
          :key="service.n"
          v-reveal="Math.min(i * 0.06, 0.18)"
          class="card"
          :class="{ wide: service.wide }"
        >
          <div class="index">{{ service.n }}</div>
          <h2>{{ service.title }}</h2>
          <p>{{ service.text }}</p>
          <div class="tags">
            <span v-for="tag in service.tags" :key="tag" class="tag tag-outline">{{ tag }}</span>
          </div>
        </Blueprint>
      </div>
    </section>

    <section class="spec-section">
      <Blueprint class="spec-sheet" v-reveal>
        <div class="spec-head">
          <span class="spec-title">{{ t.diensten.specTitle }}</span>
          <span class="spec-id">IDC-01</span>
        </div>
        <table class="table">
          <tbody>
            <tr v-for="(row, i) in t.diensten.specs" :key="i">
              <td class="spec-label">{{ row.label }}</td>
              <td class="spec-value">{{ row.value }}</td>
              <td class="spec-note">{{ row.note }}</td>
            </tr>
          </tbody>
        </table>
      </Blueprint>
    </section>
  </main>
</template>

<style scoped>
.services {
  padding: 64px 48px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px;
}
.card {
  padding: 26px;
}
.card.wide {
  grid-column: 1 / -1;
}
.index {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
  color: var(--color-accent-700);
}
.card h2 {
  font-family: var(--font-heading);
  font-size: 30px;
  text-transform: uppercase;
  margin: 6px 0 10px;
}
.card p {
  font-size: 15px;
  line-height: 1.6;
  margin: 0 0 14px;
  color: var(--color-neutral-800);
  max-width: 76ch;
}
.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.spec-section {
  padding: 0 48px 72px;
}
.spec-head {
  display: flex;
  border-bottom: 1px solid var(--color-divider);
  font-family: var(--font-heading);
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.spec-title {
  flex: 1;
  padding: 12px 22px;
}
.spec-id {
  padding: 12px 22px;
  border-left: 1px solid var(--color-divider);
  color: var(--color-accent-700);
}
.spec-label {
  width: 34%;
}
.spec-value {
  font-family: var(--font-heading);
  font-size: 20px;
}
.spec-note {
  color: var(--color-neutral-700);
}

@media (max-width: 780px) {
  .services,
  .spec-section {
    padding-left: 24px;
    padding-right: 24px;
  }
  .grid {
    grid-template-columns: 1fr;
  }
  .spec-head {
    flex-direction: column;
  }
  .spec-id {
    border-left: none;
    border-top: 1px solid var(--color-divider);
  }
}
</style>

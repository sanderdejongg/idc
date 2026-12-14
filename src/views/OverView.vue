<script setup lang="ts">
import Blueprint from '../components/Blueprint.vue';
import PageHero from '../components/PageHero.vue';
import { useI18n } from '../i18n';

const { t } = useI18n();
</script>

<template>
  <main>
    <PageHero :kicker="t.over.kicker" :title="t.over.title" />

    <section class="story">
      <div class="story-copy" v-reveal>
        <h2>{{ t.over.storyTitle }}</h2>
        <p v-for="(paragraph, i) in t.over.story" :key="i">{{ paragraph }}</p>
        <p>
          {{ t.over.storyClosing }}
          <router-link to="/contact" class="inline-link">{{ t.over.storyLink }}</router-link>
        </p>
        <div class="signature">
          <strong>Rogier Verhagen &amp; Yorrick Kuipers</strong>
          <span>{{ t.over.signatureRole }}</span>
        </div>
      </div>

      <aside class="story-side">
        <Blueprint class="commitments" v-reveal="0.1">
          <h3>{{ t.over.commitmentsTitle }}</h3>
          <div class="list">
            <div v-for="(item, i) in t.over.commitments" :key="i" class="item">
              <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ item }}</span>
            </div>
          </div>
        </Blueprint>
      </aside>
    </section>

    <section class="topics">
      <div v-for="(topic, i) in t.over.topics" :key="i" class="topic" v-reveal="i * 0.06">
        <div class="index">{{ String(i + 1).padStart(2, '0') }}</div>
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

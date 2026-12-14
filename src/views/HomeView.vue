<script setup lang="ts">
import { computed, ref } from 'vue';
import Blueprint from '../components/Blueprint.vue';
import { useHeroParallax } from '../composables/useHeroParallax';
import { useCountUp } from '../composables/useCountUp';
import heroImg from '../assets/img/hero.jpg';
import zonnepark from '../assets/img/zonnepark.jpg';
import haven from '../assets/img/haven.webp';
import gebouw from '../assets/img/gebouw.jpg';
import { useI18n } from '../i18n';

const { t } = useI18n();

const heroImgRef = ref<HTMLImageElement | null>(null);
useHeroParallax(heroImgRef);

const stats = computed(() => {
  const labels = t.value.home.stats;
  return [
    { target: 250, suffix: ' bar', label: labels.pressure },
    { target: 100, suffix: ' m', label: labels.height },
    { target: 100, suffix: ' °C', label: labels.temperature },
    { target: null, display: labels.osmosis, label: labels.optional },
  ];
});
const statCounts = useCountUp(stats.value.map((stat) => stat.target ?? 0));

const serviceImages = [heroImg, zonnepark, haven];
const services = computed(() =>
  t.value.home.services.map((service, i) => ({ ...service, img: serviceImages[i] })),
);
</script>

<template>
  <main>
    <section class="hero">
      <img
        ref="heroImgRef"
        :src="heroImg"
        :alt="t.home.heroAlt"
        class="hero-bg hero-parallax-img"
      />
      <div class="hero-content">
        <div class="kicker kicker-light">{{ t.home.kicker }}</div>
        <h1 class="hero-title">
          <span v-for="line in t.home.titleLines" :key="line">{{ line }}</span>
        </h1>
        <p class="hero-text">{{ t.home.text }}</p>
        <div class="hero-actions">
          <router-link to="/contact" class="btn btn-cta">{{ t.home.ctaInspection }}</router-link>
          <router-link
            :to="{ path: '/contact', query: { type: 'demo' } }"
            class="btn btn-outline-light"
          >
            {{ t.home.ctaDemo }}
          </router-link>
          <router-link to="/diensten" class="btn btn-outline-light">
            {{ t.home.ctaServices }}
          </router-link>
        </div>
        <p class="hero-guarantee">{{ t.home.guarantee }}</p>
      </div>
      <div class="stats">
        <div v-for="(stat, i) in stats" :key="i" class="stat">
          <div class="stat-value">
            {{ stat.target !== null ? statCounts[i] + stat.suffix : stat.display }}
          </div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <section class="services">
      <div class="section-head">
        <h2>{{ t.home.servicesTitle }}</h2>
        <router-link to="/diensten" class="link-arrow">{{ t.home.allServices }}</router-link>
      </div>
      <div class="services-grid">
        <Blueprint v-for="(service, i) in services" :key="i" v-reveal="i * 0.08" tag="figure">
          <img :src="service.img" :alt="service.alt" class="service-img" />
          <figcaption class="service-caption">
            <h3>{{ service.title }}</h3>
            <p>{{ service.text }}</p>
          </figcaption>
        </Blueprint>
      </div>
    </section>

    <section class="approach">
      <div class="approach-copy" v-reveal>
        <div class="kicker">{{ t.home.approachKicker }}</div>
        <hr class="divider" />
        <h2>{{ t.home.approachTitle }}</h2>
        <p class="approach-text">{{ t.home.approachText }}</p>
        <div class="steps">
          <div v-for="(step, i) in t.home.steps" :key="i" class="step">
            <span class="step-n">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="step-body">
              <strong>{{ step.title }}</strong>
              {{ step.text }}
            </span>
          </div>
        </div>
        <router-link to="/over-ons" class="btn btn-secondary">{{ t.home.aboutLink }}</router-link>
      </div>
      <Blueprint tag="figure" class="approach-figure" v-reveal="0.1">
        <img :src="gebouw" :alt="t.home.approachAlt" class="approach-img" />
      </Blueprint>
    </section>
  </main>
</template>

<style scoped>
main {
  overflow-x: clip;
}

.kicker {
  font-family: var(--font-heading);
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-700);
}
.kicker-light {
  font-size: 20px;
  letter-spacing: 0.16em;
  color: var(--color-accent-2);
}

/* Hero */
.hero {
  position: relative;
  overflow: hidden;
  background: var(--ink-900);
  color: #fff;
}
.hero-bg {
  position: absolute;
  top: -8%;
  left: 0;
  right: 0;
  height: 116%;
  width: 100%;
  object-fit: cover;
  opacity: 0.38;
}
.hero-content {
  position: relative;
  padding: 112px 48px 80px;
  max-width: 820px;
}
.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(44px, 8vw, 92px);
  line-height: 1;
  text-transform: uppercase;
  margin: 18px 0 0;
}
.hero-title span {
  display: block;
}
.hero-text {
  font-size: 19px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.82);
  margin: 26px 0 0;
  max-width: 54ch;
}
.hero-actions {
  display: flex;
  gap: 12px;
  margin-top: 34px;
  flex-wrap: wrap;
}
.btn-cta {
  background: var(--color-accent-2);
  color: #fff;
}
.btn-outline-light {
  border: 1px solid rgba(255, 255, 255, 0.45);
  color: #fff;
}
.hero-guarantee {
  font-family: var(--font-heading);
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent-2);
  margin: 18px 0 0;
}

.stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}
.stat {
  padding: 22px 28px;
  border-left: 1px solid rgba(255, 255, 255, 0.18);
}
.stat:first-child {
  border-left: none;
}
.stat-value {
  font-family: var(--font-heading);
  font-size: 36px;
}
.stat-label {
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
}

/* Services */
.services {
  padding: 72px 48px;
}
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.section-head h2 {
  font-family: var(--font-heading);
  font-size: 44px;
  text-transform: uppercase;
  margin: 0;
}
.link-arrow {
  font-family: var(--font-heading);
  font-size: 15px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent-700);
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin-top: 32px;
}
.service-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}
.service-caption {
  padding: 18px;
}
.service-caption h3 {
  font-family: var(--font-heading);
  font-size: 24px;
  text-transform: uppercase;
  margin: 0 0 8px;
}
.service-caption p {
  font-size: 15px;
  line-height: 1.55;
  margin: 0;
  color: var(--color-neutral-800);
}

/* Approach */
.approach {
  padding: 0 48px 72px;
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 56px;
  align-items: center;
}
.approach h2 {
  font-family: var(--font-heading);
  font-size: 40px;
  line-height: 1.05;
  text-transform: uppercase;
  margin: 0;
}
.divider {
  height: 1px;
  border: 0;
  background: var(--color-divider);
  margin: 12px 0 20px;
}
.approach-text {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-neutral-800);
  margin: 18px 0 0;
  max-width: 46ch;
}
.steps {
  display: grid;
  gap: 16px;
  margin-top: 26px;
  max-width: 48ch;
}
.step {
  display: flex;
  gap: 14px;
  align-items: baseline;
}
.step-n {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.1em;
  color: var(--color-accent-700);
  min-width: 2ch;
}
.step-body {
  font-size: 16px;
  line-height: 1.55;
}
.step-body strong {
  font-family: var(--font-heading);
  font-size: 19px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  display: block;
}
.approach-copy .btn-secondary {
  margin-top: 26px;
}
.approach-img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
}

@media (max-width: 960px) {
  .hero-content {
    padding: 88px 24px 56px;
  }
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .stat:nth-child(2) {
    border-left: none;
  }
  .services,
  .approach {
    padding-left: 24px;
    padding-right: 24px;
  }
  .services-grid {
    grid-template-columns: 1fr;
  }
  .approach {
    grid-template-columns: 1fr;
    padding-bottom: 56px;
  }
  .approach-img {
    height: 280px;
  }
}
</style>

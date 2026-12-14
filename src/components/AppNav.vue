<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import logo from '../assets/img/logo-idc.png';
import { useI18n, type Locale } from '../i18n';

const { locale, t, setLocale } = useI18n();

const links = computed(() => [
  { to: '/', label: t.value.nav.home },
  { to: '/diensten', label: t.value.nav.diensten },
  { to: '/over-ons', label: t.value.nav.over },
  { to: '/kosten', label: t.value.nav.kosten },
]);

const locales: Locale[] = ['nl', 'en'];

const menuOpen = ref(false);

function closeMenu() {
  menuOpen.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu();
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <nav class="app-nav" :class="{ open: menuOpen }">
    <router-link to="/" class="brand" :aria-label="t.nav.homeLabel" @click="closeMenu">
      <img :src="logo" alt="IDC" class="logo" />
      <span class="brand-name">Industrial Drone Cleaning</span>
    </router-link>
    <button
      type="button"
      class="menu-toggle"
      aria-controls="nav-menu"
      :aria-expanded="menuOpen"
      :aria-label="menuOpen ? t.nav.closeMenu : t.nav.openMenu"
      @click="menuOpen = !menuOpen"
    >
      <span class="bar" />
      <span class="bar" />
      <span class="bar" />
    </button>
    <div id="nav-menu" class="nav-menu">
      <router-link
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav-link"
        @click="closeMenu"
      >
        {{ link.label }}
      </router-link>
      <div class="nav-actions">
        <div class="lang-switch" role="group" :aria-label="t.nav.language">
          <button
            v-for="code in locales"
            :key="code"
            type="button"
            class="lang-option"
            :class="{ active: locale === code }"
            :aria-pressed="locale === code"
            :lang="code"
            @click="setLocale(code)"
          >
            {{ code.toUpperCase() }}
          </button>
        </div>
        <router-link to="/contact" class="btn cta" @click="closeMenu">
          {{ t.nav.contact }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.app-nav {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 16px 48px;
  background: var(--ink-900);
  position: sticky;
  top: 0;
  z-index: 20;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
  text-decoration: none;
}

.logo {
  height: 22px;
  width: auto;
  display: block;
}

.nav-menu,
.nav-actions {
  display: flex;
  align-items: center;
  gap: 24px;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 0 9px;
  background: none;
  border: 0;
  cursor: pointer;
}
.bar {
  display: block;
  height: 2px;
  background: #fff;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}
.open .bar:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.open .bar:nth-child(2) {
  opacity: 0;
}
.open .bar:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.brand-name {
  font-family: var(--font-heading);
  font-size: 15px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
}

.nav-link {
  font-family: var(--font-heading);
  font-size: 15px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fff;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 6px 2px;
}
.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-accent-2);
}
.nav-link.router-link-exact-active {
  color: var(--color-accent-2);
}

.lang-switch {
  display: flex;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.lang-option {
  font-family: var(--font-heading);
  font-size: 13px;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.72);
  background: none;
  border: 0;
  cursor: pointer;
  padding: 5px 9px;
}
.lang-option + .lang-option {
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}
.lang-option:hover {
  color: #fff;
}
.lang-option.active {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

.cta {
  background: var(--color-accent-2);
  color: #fff;
}
.cta:hover {
  color: #fff;
  opacity: 0.9;
}

@media (max-width: 860px) {
  .app-nav {
    padding: 14px 20px;
    gap: 14px;
  }
  .brand-name {
    display: none;
  }
  .menu-toggle {
    display: flex;
  }
  .nav-menu {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 8px 20px 20px;
    background: var(--ink-900);
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
  }
  .open .nav-menu {
    display: flex;
  }
  .nav-link {
    padding: 14px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  }
  .nav-actions {
    justify-content: space-between;
    padding-top: 18px;
  }
}
</style>

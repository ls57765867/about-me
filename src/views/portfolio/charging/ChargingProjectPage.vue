<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import aboutPillHeroImage from '../../../assets/portfolio/charging/about-pill-hero.webp'
import aboutPillStationImage from '../../../assets/portfolio/charging/about-pill-station.webp'
import blackStationImage from '../../../assets/portfolio/charging/black-ev-station.webp'
import carPlugImage from '../../../assets/portfolio/charging/car-plug-detail.webp'
import chargingStationCenterImage from '../../../assets/portfolio/charging/charging-station-center.webp'
import hubImage from '../../../assets/portfolio/charging/charging-hub.webp'
import heroImage from '../../../assets/portfolio/charging/hero-charger-car.webp'
import plugImage from '../../../assets/portfolio/charging/plug-closeup.webp'
import skyStationImage from '../../../assets/portfolio/charging/sky-stations.webp'
import stationImage from '../../../assets/portfolio/charging/station-car.webp'
import wallChargerImage from '../../../assets/portfolio/charging/wall-chargers.webp'

type TextPair = [string, string]
type TextTriple = [string, string, string]
type Review = [string, string, string, string]
type Plan = [string, string, string, string[]]

const { t, tm, rt, locale } = useI18n()

const pair = (key: string): TextPair => {
  const value = tm(key) as string[]
  return [rt(value[0]), rt(value[1])]
}

const list = (key: string) => (tm(key) as string[]).map(item => rt(item))

const plan = (price: string, unit: string, key: string): Plan => {
  const value = tm(key) as [string, string[]]
  return [price, unit, rt(value[0]), value[1].map(feature => rt(feature))]
}

const metrics = computed<TextPair[]>(() => [
  ['570+', t('charging.metrics.premium')],
  ['2200+', t('charging.metrics.highPowered')],
  ['1200+', t('charging.metrics.dcFast')],
  ['1400+', t('charging.metrics.level2')],
  ['24/7', t('charging.metrics.reliability')]
])

const steps = computed<TextTriple[]>(() => [
  ['01', ...pair('charging.steps.locate')],
  ['02', ...pair('charging.steps.arrive')],
  ['03', ...pair('charging.steps.initiate')],
  ['04', ...pair('charging.steps.connect')],
  ['05', ...pair('charging.steps.monitor')],
  ['06', ...pair('charging.steps.unplug')]
])

const benefits = computed<TextPair[]>(() => [
  pair('charging.benefits.reliability'),
  pair('charging.benefits.speed'),
  pair('charging.benefits.simple'),
  pair('charging.benefits.location')
])

const plans = computed<Plan[]>(() => [
  plan('$0.45', '/kWh', 'charging.pricing.payg'),
  plan('$300', '/mo', 'charging.pricing.member'),
  plan('$0.99', '/dolt', 'charging.pricing.fleet')
])

const stationCards = computed<TextPair[]>(() => [
  [skyStationImage, list('charging.stations.cards')[0]],
  [hubImage, list('charging.stations.cards')[1]],
  [wallChargerImage, list('charging.stations.cards')[2]]
])

const reviews = computed<Review[]>(() => {
  const roles = list('charging.reviews.roles')
  const quotes = list('charging.reviews.quotes')

  return [
    ['Sarah H.', roles[0], quotes[0], 'https://randomuser.me/api/portraits/women/44.jpg'],
    ['Ayon Beary', roles[1], quotes[1], 'https://randomuser.me/api/portraits/men/32.jpg'],
    ['Jessica L.', roles[2], quotes[2], 'https://randomuser.me/api/portraits/women/68.jpg']
  ]
})

const faqs = computed<TextPair[]>(() => (tm('charging.faq.items') as string[][]).map(item => [rt(item[0]), rt(item[1])]))

const heroAvatars = [
  'https://randomuser.me/api/portraits/women/32.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/76.jpg'
]

const activeFaqIndex = ref<number | null>(0)

const toggleFaq = (index: number) => {
  activeFaqIndex.value = activeFaqIndex.value === index ? null : index
}

const toggleLocale = () => {
  locale.value = locale.value === 'en' ? 'zh' : 'en'
  window.localStorage.setItem('locale', locale.value)
}

onMounted(() => {
  document.body.classList.add('charging-project-body')
})

onUnmounted(() => {
  document.body.classList.remove('charging-project-body')
})
</script>

<template>
  <main class="charging-project-page">
    <header class="charge-nav" aria-label="VoltPeak navigation">
      <a class="charge-logo" href="/">VoltPeak</a>
      <nav>
        <a href="#about">{{ t('charging.nav.home') }}</a>
        <a href="#features">{{ t('charging.nav.about') }}</a>
        <a href="#pricing">{{ t('charging.nav.features') }}</a>
        <a href="#stations">{{ t('charging.nav.station') }}</a>
        <a href="#support">{{ t('charging.nav.support') }}</a>
      </nav>
      <div class="charge-actions">
        <button class="language-toggle" type="button" @click="toggleLocale">{{ t('charging.nav.language') }}</button>
        <a href="#pricing">{{ t('charging.nav.login') }}</a>
        <a class="pill-button" href="#newsletter">{{ t('charging.nav.contact') }}</a>
      </div>
    </header>

    <section class="charge-hero">
      <div class="hero-visual">
        <img :src="heroImage" alt="VoltPeak charger beside a white electric vehicle" />
      </div>

      <div class="hero-copy">
        <p class="micro-label">{{ t('charging.hero.label') }}</p>
        <h1>{{ t('charging.hero.title') }}</h1>
        <p>{{ t('charging.hero.body') }}</p>
        <a class="dark-button" href="#stations">{{ t('charging.hero.cta') }}</a>
      </div>

      <div class="hero-overlay">
        <span class="hero-note top-note"><strong>{{ t('charging.hero.displayTitle') }}</strong>{{ t('charging.hero.displayBody') }}</span>
        <span class="hero-note bottom-note"><strong>{{ t('charging.hero.speedTitle') }}</strong>{{ t('charging.hero.speedBody') }}</span>
        <div class="customer-proof">
          <span class="avatar-stack" aria-hidden="true">
            <img v-for="avatar in heroAvatars" :key="avatar" :src="avatar" alt="" loading="lazy" />
          </span>
          <strong>102K+</strong>
          <small>{{ t('charging.hero.review') }}</small>
        </div>
      </div>
    </section>

    <section class="metrics-row" aria-label="VoltPeak network metrics">
      <article v-for="[value, label] in metrics" :key="label">
        <strong>{{ value }}</strong>
        <span>{{ label }}</span>
      </article>
    </section>

    <section id="about" class="center-section about-section">
      <div class="about-heading">
        <p>{{ t('charging.about.label') }}</p>
        <h2>{{ t('charging.about.title') }}</h2>
      </div>
      <p class="about-story">
        <strong>VoltPeak</strong> {{ t('charging.about.part1') }}
        <span class="about-pill">
          <img :src="aboutPillHeroImage" alt="" />
        </span>
        {{ t('charging.about.part2') }} <strong>{{ t('charging.about.part3') }}</strong>
        {{ t('charging.about.part4') }} <strong class="no-break">{{ t('charging.about.part5') }}</strong>
        <span class="about-pill">
          <img :src="aboutPillStationImage" alt="" />
        </span>
        {{ t('charging.about.part6') }} <strong>{{ t('charging.about.part7') }}</strong>
        {{ t('charging.about.part8') }}
      </p>
    </section>

    <section class="how-section">
      <div class="how-stage">
        <div class="product-center">
          <img :src="chargingStationCenterImage" alt="Front view of a VoltPeak charging station" />
        </div>
        <div class="section-heading how-heading">
          <p>{{ t('charging.how.label') }}</p>
          <h2>{{ t('charging.how.title') }}</h2>
          <span>{{ t('charging.how.body') }}</span>
        </div>
        <div class="steps-layout">
          <div class="step-column">
            <article v-for="[num, title, body] in steps.filter((_, index) => index % 2 === 0)" :key="num" class="step-card">
              <strong>{{ num }}</strong>
              <h3>{{ title }}</h3>
              <p>{{ body }}</p>
            </article>
          </div>
          <div class="step-column">
            <article v-for="[num, title, body] in steps.filter((_, index) => index % 2 === 1)" :key="num" class="step-card">
              <strong>{{ num }}</strong>
              <h3>{{ title }}</h3>
              <p>{{ body }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="benefits-section">
      <div class="section-heading benefits-heading">
        <p>{{ t('charging.benefitsHeading.label') }}</p>
        <h2>{{ t('charging.benefitsHeading.title') }}</h2>
        <span>{{ t('charging.benefitsHeading.body') }}</span>
      </div>
      <div class="benefit-grid">
        <div class="benefit-copy">
          <article v-for="([title, body], index) in benefits.slice(0, 2)" :key="title" class="benefit-item">
            <span class="line-icon" :class="`line-icon-${index + 1}`" aria-hidden="true" />
            <h3>{{ title }}</h3>
            <p>{{ body }}</p>
          </article>
        </div>
        <figure class="benefit-image benefit-image-primary">
          <img :src="stationImage" alt="Electric vehicle charging at a VoltPeak station" />
        </figure>
        <figure class="benefit-image benefit-image-secondary">
          <img :src="plugImage" alt="Driver connecting an EV charging plug" />
        </figure>
        <div class="benefit-copy">
          <article v-for="([title, body], index) in benefits.slice(2)" :key="title" class="benefit-item">
            <span class="line-icon" :class="`line-icon-${index + 3}`" aria-hidden="true" />
            <h3>{{ title }}</h3>
            <p>{{ body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="pricing" class="pricing-section">
      <div class="section-heading">
        <p class="micro-label">{{ t('charging.pricing.label') }}</p>
        <h2>{{ t('charging.pricing.title') }}</h2>
        <span>{{ t('charging.pricing.body') }}</span>
      </div>
      <div class="plan-grid">
        <article v-for="[price, unit, title, features] in plans" :key="title" class="plan-card">
          <span class="plan-bolt" aria-hidden="true" />
          <h3>{{ title }}</h3>
          <p><strong>{{ price }}</strong><small>{{ unit }}</small></p>
          <ul>
            <li v-for="feature in features" :key="feature">{{ feature }}</li>
          </ul>
          <a class="dark-button" href="#newsletter">{{ t('charging.pricing.cta') }}</a>
        </article>
      </div>
    </section>

    <section id="stations" class="stations-section">
      <div class="section-heading">
        <p class="micro-label">{{ t('charging.stations.label') }}</p>
        <h2>{{ t('charging.stations.title') }}</h2>
        <span>{{ t('charging.stations.body') }}</span>
      </div>
      <div class="station-grid">
        <article v-for="[src, title] in stationCards" :key="title" class="station-card">
          <img :src="src" :alt="title" />
          <div aria-label="Find station">
            <i aria-hidden="true" />
            <small>{{ t('charging.stations.find') }}</small>
          </div>
        </article>
      </div>
    </section>

    <section class="reviews-section">
      <div class="section-heading">
        <p class="micro-label">{{ t('charging.reviews.label') }}</p>
        <h2>{{ t('charging.reviews.title') }}</h2>
        <span>{{ t('charging.reviews.body') }}</span>
      </div>
      <div class="review-grid">
        <article v-for="[name, role, quote, avatar] in reviews" :key="name" class="review-card">
          <div class="review-person">
            <img :src="avatar" :alt="`${name} portrait`" loading="lazy" />
            <div>
              <strong>{{ name }}</strong>
              <small>{{ role }}</small>
            </div>
          </div>
          <div class="review-rating" :aria-label="t('charging.reviews.verified')">
            <span aria-hidden="true">★★★★★</span>
            <i aria-hidden="true" />
          </div>
          <p>{{ quote }}</p>
          <b aria-hidden="true">&rdquo;</b>
        </article>
      </div>
      <a class="dark-button" href="#support">{{ t('charging.reviews.more') }}</a>
    </section>

    <section id="support" class="faq-section">
      <div class="section-heading">
        <p class="micro-label">{{ t('charging.faq.label') }}</p>
        <h2>{{ t('charging.faq.title') }}</h2>
        <span>{{ t('charging.faq.body') }}</span>
      </div>
      <div class="faq-layout">
        <img :src="blackStationImage" alt="Black electric car at a charging station" />
        <div class="faq-list">
          <details
            v-for="([question, answer], index) in faqs"
            :key="question"
            :open="activeFaqIndex === index"
          >
            <summary @click.prevent="toggleFaq(index)">{{ question }}</summary>
            <p>{{ answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section id="newsletter" class="newsletter-section">
      <div>
        <p class="micro-label">{{ t('charging.newsletter.label') }}</p>
        <h2>{{ t('charging.newsletter.title') }}</h2>
        <form @submit.prevent>
          <input type="email" :aria-label="t('charging.newsletter.email')" :placeholder="t('charging.newsletter.email')" />
          <button type="submit">{{ t('charging.newsletter.submit') }}</button>
        </form>
      </div>
      <img :src="carPlugImage" alt="Close up of a charging connector plugged into an EV" />
    </section>

    <footer class="charge-footer">
      <strong>VoltPeak</strong>
      <nav>
        <a href="#about">{{ t('charging.nav.home') }}</a>
        <a href="#features">{{ t('charging.nav.about') }}</a>
        <a href="#pricing">{{ t('charging.nav.features') }}</a>
        <a href="#stations">{{ t('charging.nav.station') }}</a>
        <a href="#support">{{ t('charging.nav.support') }}</a>
      </nav>
    </footer>
  </main>
</template>

<style scoped>
:global(body.charging-project-body) {
  overflow: auto;
  background: #fff;
}

:global(body.charging-project-body #app) {
  height: auto;
  min-height: 100%;
}

.charging-project-page {
  min-height: 100vh;
  overflow-x: hidden;
  background: #fff;
  color: #151819;
  font-family: Inter, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}

.charge-nav,
.metrics-row,
.center-section,
.how-section,
.benefits-section,
.pricing-section,
.stations-section,
.reviews-section,
.faq-section,
.newsletter-section,
.charge-footer {
  width: min(100% - 48px, 1180px);
  margin-inline: auto;
}

.charge-nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 28px;
  padding: 20px max(48px, calc((100vw - 1580px) / 2));
  border-bottom: 1px solid rgba(20, 24, 26, 0.08);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(18px);
  box-shadow: 0 12px 34px rgba(30, 43, 52, 0.06);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.charge-logo {
  font-size: 25px;
  text-transform: none;
}

.charge-nav nav,
.charge-actions {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 32px);
}

.charge-nav nav {
  justify-content: center;
  color: #5f686d;
}

.charge-actions {
  justify-content: flex-end;
}

.language-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  border: 1px solid rgba(21, 24, 25, 0.16);
  border-radius: 999px;
  padding: 0 14px;
  background: rgba(255, 255, 255, 0.7);
  color: #151819;
  font: inherit;
  font-size: 12px;
  font-weight: 900;
  text-transform: none;
  cursor: pointer;
}

.pill-button,
.dark-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  border-radius: 999px;
  padding: 0 22px;
  border: 0;
  background: #151819;
  color: #fff;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  box-shadow: 0 14px 28px rgba(21, 24, 25, 0.12);
}

.charge-hero {
  position: relative;
  display: flex;
  height: 100vh;
  min-height: 720px;
  width: 100%;
  align-items: flex-start;
  overflow: hidden;
  --hero-left: clamp(86px, 7vw, 136px);

  padding: clamp(118px, 12vh, 160px) var(--hero-left) clamp(70px, 8vh, 120px);
  background: #eef2f4;
}

.charge-hero::after {
  position: absolute;
  inset: 0;
  z-index: 2;
  background:
    linear-gradient(90deg, rgba(247, 248, 244, 0.78) 0%, rgba(247, 248, 244, 0.56) 24%, rgba(247, 248, 244, 0.14) 43%, rgba(247, 248, 244, 0) 62%),
    linear-gradient(180deg, rgba(247, 248, 244, 0.24) 0%, rgba(247, 248, 244, 0) 22%, rgba(215, 223, 255, 0.08) 100%);
  content: "";
}

.hero-copy {
  position: relative;
  z-index: 3;
  max-width: 500px;
}

.micro-label {
  margin: 0 0 10px;
  color: #4c6f79;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.hero-copy h1,
.section-heading h2,
.center-section h2,
.newsletter-section h2 {
  margin: 0;
  color: #171b1d;
  font-weight: 950;
  line-height: 0.98;
}

.hero-copy h1 {
  max-width: 520px;
  font-size: clamp(54px, 4.3vw, 88px);
}

.hero-copy p:not(.micro-label) {
  max-width: 450px;
  margin: 22px 0 26px;
  color: #20292e;
  font-size: clamp(16px, 1.05vw, 20px);
  line-height: 1.7;
}

.hero-visual {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.hero-visual img {
  position: absolute;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  min-height: 0;
  object-fit: cover;
  object-position: center center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

.hero-note {
  position: absolute;
  max-width: 290px;
  border: 1px solid rgba(255, 255, 255, 0.42);
  border-radius: 14px;
  padding: 18px 20px;
  background: rgba(255, 255, 255, 0.24);
  color: #4a5359;
  font-size: clamp(12px, 0.85vw, 16px);
  font-weight: 800;
  line-height: 1.42;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(10px);
}

.hero-note strong {
  display: block;
  margin-bottom: 8px;
  color: #23282b;
  font-size: clamp(20px, 1.45vw, 28px);
  line-height: 1.05;
}

.top-note {
  right: max(70px, 8vw);
  top: 21%;
}

.bottom-note {
  left: var(--hero-left);
  bottom: 10%;
  border: 0;
  padding: 0;
  background: transparent;
  box-shadow: none;
  backdrop-filter: none;
}

.customer-proof {
  position: absolute;
  right: max(72px, 8.6vw);
  bottom: 9%;
  display: grid;
  gap: 5px;
  justify-items: start;
  color: #151819;
  font-size: 16px;
}

.customer-proof strong {
  font-size: clamp(40px, 3.6vw, 64px);
  line-height: 1;
}

.customer-proof small {
  color: #151819;
  font-weight: 800;
}

.avatar-stack {
  display: flex;
}

.avatar-stack img {
  width: 34px;
  height: 34px;
  margin-right: -9px;
  border: 2px solid #fff;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 16px rgba(21, 24, 25, 0.12);
}

.metrics-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  width: 80vw;
  min-height: 212px;
  align-items: center;
  margin-top: 48px;
  border: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(246, 246, 244, 0.56) 18%,
    rgba(235, 236, 232, 0.84) 50%,
    rgba(246, 246, 244, 0.56) 82%,
    rgba(255, 255, 255, 0) 100%
  );
}

.metrics-row article {
  padding: 50px 18px 52px;
  text-align: center;
}

.metrics-row strong {
  display: block;
  margin-bottom: 12px;
  color: #050505;
  font-size: clamp(40px, 3vw, 50px);
  font-weight: 950;
  line-height: 1;
}

.metrics-row span {
  color: #151819;
  font-size: clamp(15px, 1vw, 18px);
  font-weight: 300;
  line-height: 1.25;
  white-space: nowrap;
}

.center-section,
.how-section,
.benefits-section,
.pricing-section,
.stations-section,
.reviews-section,
.faq-section {
  padding: clamp(72px, 8vw, 112px) 0;
}

.about-section {
  position: relative;
  width: min(100% - 64px, 1180px);
  max-width: 1180px;
  padding: 108px 0 126px;
  text-align: center;
}

.about-heading {
  margin-bottom: 52px;
}

.about-heading p,
.about-heading h2 {
  margin: 0;
  color: #07090a;
  font-size: clamp(38px, 3.45vw, 56px);
  font-weight: 950;
  line-height: 1.12;
}

.center-section h2,
.section-heading h2,
.newsletter-section h2 {
  font-size: clamp(34px, 4.6vw, 58px);
}

.center-section > p:not(.micro-label),
.section-heading span {
  display: block;
  max-width: 620px;
  margin: 16px auto 0;
  color: #5f686d;
  font-size: 16px;
  line-height: 1.7;
}

.center-section.about-section > p.about-story {
  display: block;
  max-width: 1120px;
  margin: 0 auto;
  color: #2e3234;
  font-family: "Aptos Narrow", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif;
  font-size: clamp(36px, 3.05vw, 54px);
  font-stretch: condensed;
  font-weight: 350;
  line-height: 1.43;
  letter-spacing: 0;
}

.center-section.about-section > p.about-story strong {
  color: #151819;
  font-weight: 850;
}

.no-break {
  white-space: nowrap;
}

.about-pill {
  display: inline-flex;
  width: clamp(118px, 8.5vw, 140px);
  height: clamp(44px, 3.25vw, 52px);
  margin: 0 12px;
  overflow: hidden;
  vertical-align: -0.28em;
  border-radius: 999px;
  background: #eaf4fb;
  box-shadow: 0 8px 22px rgba(69, 111, 140, 0.14);
}

.about-pill img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.how-section,
.pricing-section {
  width: 100%;
  background: #f2f3ee;
}

.section-heading {
  width: min(100% - 48px, 820px);
  margin: 0 auto 52px;
  text-align: center;
}

.how-section {
  position: relative;
  overflow-x: hidden;
  padding: 0;
}

.how-heading {
  position: absolute;
  top: clamp(34px, 3.8vw, 64px);
  left: 50%;
  z-index: 2;
  width: min(100% - 48px, 980px);
  margin-bottom: 0;
  transform: translateX(-50%);
}

.how-heading p,
.how-heading h2 {
  margin: 0;
  color: #080909;
  font-size: clamp(36px, 3.45vw, 58px);
  font-weight: 950;
  line-height: 1.08;
}

.how-heading h2 {
  margin-top: 10px;
}

.how-heading span {
  max-width: 980px;
  margin-top: 28px;
  color: #191d1f;
  font-size: clamp(17px, 1.25vw, 23px);
  font-weight: 400;
  line-height: 1.45;
}

.how-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.steps-layout {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  width: min(calc(100% - 9vw), 1220px);
  height: 100%;
  grid-template-columns: minmax(220px, 1fr) minmax(18vw, 310px) minmax(220px, 1fr);
  align-items: start;
  gap: clamp(24px, 4vw, 58px);
  margin-inline: auto;
  padding-top: clamp(300px, 21vw, 390px);
  padding-bottom: clamp(24px, 3vw, 56px);
}

.step-column {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-rows: repeat(3, minmax(0, 1fr));
  align-self: stretch;
  gap: 0;
}

.step-column:first-child {
  grid-column: 1;
}

.step-column:last-child {
  grid-column: 3;
}

.step-card {
  display: grid;
  align-content: start;
  min-height: 0;
  padding: clamp(10px, 1.25vw, 18px) 0;
  border-bottom: 1px solid rgba(17, 21, 22, 0.17);
  text-align: right;
}

.step-column:last-child .step-card {
  text-align: left;
}

.step-card strong {
  display: block;
  margin-bottom: clamp(10px, 1.25vw, 20px);
  color: #111;
  font-size: clamp(28px, 3vw, 56px);
  font-weight: 950;
  line-height: 1;
}

.step-card h3 {
  margin: 0 0 clamp(8px, 1vw, 16px);
  color: #20272b;
  font-size: clamp(16px, 1.45vw, 28px);
  font-weight: 950;
  line-height: 1.18;
}

.benefit-item h3,
.plan-card h3 {
  margin: 0 0 10px;
  color: #20272b;
  font-size: 18px;
  font-weight: 950;
}

.step-card p {
  margin: 0;
  color: #657078;
  font-size: clamp(11px, 0.95vw, 18px);
  line-height: 1.42;
}

.benefit-item p,
.review-card p,
.faq-list p {
  margin: 0;
  color: #657078;
  font-size: 14px;
  line-height: 1.65;
}

.product-center {
  position: relative;
  z-index: 0;
  width: 100%;
  pointer-events: none;
}

.product-center img {
  display: block;
  width: 100%;
  height: auto;
  max-width: none;
  max-height: none;
  object-fit: contain;
  object-position: 50% 50%;
  mix-blend-mode: multiply;
  filter: none;
}

.benefit-grid {
  display: grid;
  width: min(100% - 48px, 1680px);
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-rows: auto;
  align-items: stretch;
  gap: clamp(44px, 4.2vw, 64px) clamp(54px, 5vw, 86px);
  margin: 0 auto;
}

.benefit-image {
  display: block;
  align-self: stretch;
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  border-radius: 34px;
  line-height: 0;
}

.benefit-image img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: cover;
  object-position: center;
}

.benefit-image-primary {
  grid-column: 5 / 13;
  grid-row: 1;
}

.benefit-image-secondary {
  grid-column: 1 / 9;
  grid-row: 2;
}

.benefit-copy {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  align-content: start;
  align-self: stretch;
  gap: clamp(24px, 2.4vw, 32px);
}

.benefit-copy:first-child {
  grid-column: 1 / 5;
  grid-row: 1;
}

.benefit-copy:last-child {
  grid-column: 9 / 13;
  grid-row: 2;
}

.benefit-item {
  position: relative;
  display: grid;
  align-content: start;
  min-height: 0;
  height: 100%;
  padding: 0 0 clamp(18px, 1.8vw, 24px);
  border-bottom: 1px solid rgba(17, 21, 22, 0.22);
}

.benefit-item + .benefit-item {
  margin-top: 0;
}

.section-heading:not(.how-heading) {
  width: min(100% - 48px, 980px);
  margin-bottom: clamp(44px, 5vw, 64px);
}

.section-heading:not(.how-heading) p,
.section-heading:not(.how-heading) h2 {
  margin: 0;
  color: #080909;
  font-size: clamp(36px, 3.45vw, 56px);
  font-weight: 950;
  line-height: 1.08;
  text-transform: none;
}

.section-heading:not(.how-heading) h2 {
  margin-top: 12px;
}

.section-heading:not(.how-heading) span {
  max-width: 760px;
  margin-top: 24px;
  color: #7a8388;
  font-size: clamp(14px, 0.95vw, 17px);
  font-weight: 400;
  line-height: 1.65;
}

.benefit-item h3 {
  margin: clamp(16px, 1.5vw, 20px) 0 clamp(12px, 1.2vw, 16px);
  color: #101214;
  font-size: clamp(22px, 1.55vw, 28px);
  font-weight: 900;
  line-height: 1.18;
}

.benefit-item p {
  max-width: 680px;
  margin: 0;
  color: #4f565b;
  font-size: clamp(14px, 0.92vw, 16px);
  line-height: 1.52;
}

.line-icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border: 1px solid rgba(17, 21, 22, 0.22);
  border-radius: 9px;
  background: #fff;
}

.line-icon::after {
  position: absolute;
  width: 42px;
  height: 42px;
  background-color: #101214;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  content: "";
}

.line-icon-1::after {
  mask: url("data:image/svg+xml,%3Csvg viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-width='3.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M24 5 38 10v12c0 9-5.8 16.5-14 20-8.2-3.5-14-11-14-20V10l14-5Z'/%3E%3Cpath d='m24 17 3.2 4.1 4.8 1.1-3.1 3.9.4 5-5.3-2.2-5.3 2.2.4-5-3.1-3.9 4.8-1.1L24 17Z'/%3E%3C/svg%3E") center / contain no-repeat;
}

.line-icon-1::before {
  content: none;
}

.line-icon-2::after {
  mask: url("data:image/svg+xml,%3Csvg viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-width='3.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 42V9a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v33'/%3E%3Cpath d='M9 42h28'/%3E%3Cpath d='M16 15h14v10H16z'/%3E%3Cpath d='m24 29-4 5h5l-3 5 7-7h-5l3-3'/%3E%3Cpath d='M34 19h4a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-4'/%3E%3Cpath d='M40 19v-5'/%3E%3C/svg%3E") center / contain no-repeat;
}

.line-icon-2::before {
  content: none;
}

.line-icon-3::after {
  mask: url("data:image/svg+xml,%3Csvg viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-width='3.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='16' cy='10' r='4'/%3E%3Cpath d='M8 25v-4a8 8 0 0 1 16 0v4'/%3E%3Cpath d='M5 25h19l4 13H9L5 25Z'/%3E%3Cpath d='M30 18h8'/%3E%3Cpath d='M34 14v8'/%3E%3Cpath d='M35 28h7l-3 9h-7l3-9Z'/%3E%3C/svg%3E") center / contain no-repeat;
}

.line-icon-3::before {
  content: none;
}

.line-icon-4::after {
  mask: url("data:image/svg+xml,%3Csvg viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-width='3.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M24 43s13-11.5 13-24A13 13 0 0 0 11 19c0 12.5 13 24 13 24Z'/%3E%3Ccircle cx='24' cy='19' r='5'/%3E%3Cpath d='M13 40c3-2 19-2 22 0'/%3E%3C/svg%3E") center / contain no-repeat;
}

.line-icon-4::before {
  content: none;
}

.plan-grid {
  display: grid;
  width: min(100% - 48px, 940px);
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-inline: auto;
}

.plan-card {
  position: relative;
  min-height: 330px;
  overflow: hidden;
  border: 1px solid rgba(141, 166, 190, 0.24);
  border-radius: 18px;
  padding: 32px 28px 28px;
  background:
    radial-gradient(circle at 50% 92%, rgba(94, 180, 255, 0.36), transparent 34%),
    linear-gradient(160deg, #ffffff 0%, #eef3ff 100%);
  text-align: center;
  box-shadow: 0 18px 48px rgba(75, 91, 110, 0.08);
}

.plan-card:nth-child(2) {
  transform: translateY(-10px);
  box-shadow: 0 24px 60px rgba(55, 89, 142, 0.16);
}

.plan-bolt {
  position: relative;
  display: block;
  width: 24px;
  height: 30px;
  margin: 0 auto 12px;
  color: #07aaff;
}

.plan-bolt::before {
  position: absolute;
  inset: 0;
  background: currentColor;
  clip-path: polygon(46% 0, 90% 0, 58% 42%, 86% 42%, 28% 100%, 42% 56%, 12% 56%);
  content: "";
}

.plan-card p {
  margin: 18px 0 20px;
}

.plan-card strong {
  font-size: 38px;
  font-weight: 950;
}

.plan-card small {
  color: #66727a;
  font-weight: 900;
}

.plan-card ul {
  min-height: 78px;
  margin: 0 0 22px;
  padding: 0;
  color: #58636b;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.8;
  list-style: none;
}

.station-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: clamp(18px, 2vw, 28px);
}

.station-card {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1 / 1.04;
  border-radius: 18px;
  background: #d8e5ea;
}

.station-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.station-card div {
  position: absolute;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 54px;
  border-radius: 24px 0 0 0;
  padding: 0 18px 0 16px;
  background: #fff;
  color: #101214;
  box-shadow: -12px -12px 28px rgba(255, 255, 255, 0.28);
}

.station-card small {
  color: #6f7b82;
  font-size: clamp(14px, 1.05vw, 18px);
  font-weight: 700;
}

.station-card i {
  position: relative;
  display: block;
  width: 28px;
  height: 28px;
  border: 2px solid #101214;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
}

.station-card i::before {
  position: absolute;
  top: 7px;
  left: 7px;
  width: 10px;
  height: 10px;
  border: 2px solid #101214;
  border-radius: 50%;
  content: "";
}

.station-card i::after {
  position: absolute;
  right: 8px;
  bottom: -8px;
  width: 20px;
  height: 2px;
  border-radius: 999px;
  background: #101214;
  content: "";
  transform: rotate(45deg);
  transform-origin: right center;
}

.reviews-section {
  width: 100%;
  background: #f2f3ee;
  text-align: center;
}

.review-grid {
  display: grid;
  width: min(100% - 48px, 1180px);
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-inline: auto;
  margin-bottom: 34px;
}

.review-card {
  position: relative;
  min-height: 210px;
  border: 1px solid #e6e8e4;
  border-radius: 18px;
  padding: 24px;
  background: #fff;
  text-align: left;
  box-shadow: 0 14px 34px rgba(80, 90, 95, 0.05);
}

.review-person {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
}

.review-person img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
}

.review-person strong,
.review-person small {
  display: block;
}

.review-person small {
  color: #657078;
}

.review-rating {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 28px;
}

.review-rating span {
  color: #101214;
  font-size: 20px;
  letter-spacing: 1px;
  line-height: 1;
}

.review-rating i {
  position: relative;
  display: grid;
  width: 22px;
  height: 22px;
  place-items: center;
  background: #55a7ff;
  clip-path: polygon(
    50% 0,
    60% 15%,
    76% 8%,
    80% 26%,
    98% 30%,
    88% 45%,
    100% 60%,
    82% 66%,
    82% 84%,
    64% 80%,
    50% 100%,
    36% 80%,
    18% 84%,
    18% 66%,
    0 60%,
    12% 45%,
    2% 30%,
    20% 26%,
    24% 8%,
    40% 15%
  );
}

.review-rating i::after {
  width: 9px;
  height: 5px;
  border-bottom: 2px solid #fff;
  border-left: 2px solid #fff;
  content: "";
  transform: translateY(-1px) rotate(-45deg);
}

.review-card b {
  position: absolute;
  right: 24px;
  bottom: 12px;
  background: linear-gradient(180deg, rgba(224, 228, 235, 0.88), rgba(154, 178, 255, 0.72));
  background-clip: text;
  color: transparent;
  font-size: 118px;
  line-height: 1;
}

.faq-layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 44px;
}

.faq-layout img {
  width: 100%;
  aspect-ratio: 1.06;
  border-radius: 20px;
  object-fit: cover;
}

.faq-list {
  display: grid;
  gap: 0;
}

.faq-list details {
  border-bottom: 1px solid #e1e5e0;
  padding: 18px 0;
}

.faq-list summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  color: #252b2e;
  font-size: 16px;
  font-weight: 950;
  cursor: pointer;
  list-style: none;
}

.faq-list summary::-webkit-details-marker {
  display: none;
}

.faq-list summary::after {
  content: "+";
  color: #2c3b42;
  font-size: 22px;
  font-weight: 700;
}

.faq-list details[open] summary::after {
  content: "-";
}

.faq-list p {
  max-width: 620px;
  padding-top: 12px;
}

.newsletter-section {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  overflow: hidden;
  margin-bottom: 80px;
  border-radius: 24px;
  background: linear-gradient(120deg, #eef4ff, #f8f8f3);
}

.newsletter-section > div {
  padding: clamp(34px, 5vw, 72px);
}

.newsletter-section h2 {
  max-width: 430px;
  margin-bottom: 28px;
}

.newsletter-section form {
  display: flex;
  width: min(100%, 420px);
  min-height: 48px;
  overflow: hidden;
  border-radius: 999px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(100, 120, 130, 0.12);
}

.newsletter-section input {
  min-width: 0;
  flex: 1;
  border: 0;
  padding: 0 20px;
  background: transparent;
  outline: 0;
}

.newsletter-section button {
  margin: 5px;
  border: 0;
  border-radius: 999px;
  padding: 0 20px;
  background: #151819;
  color: #fff;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.newsletter-section img {
  width: 100%;
  height: 100%;
  min-height: 340px;
  object-fit: cover;
  object-position: center;
}

.charge-footer {
  display: grid;
  justify-items: center;
  gap: 22px;
  padding: 58px 0 70px;
  border-top: 1px solid #e3e7e1;
  text-align: center;
}

.charge-footer strong {
  font-size: 24px;
  font-weight: 950;
}

.charge-footer nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
  color: #5f686d;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.charge-footer small {
  color: #6c747a;
  font-size: 12px;
}

@media (max-width: 920px) {
  .charge-nav {
    position: fixed;
    grid-template-columns: 1fr;
    justify-items: center;
    padding-inline: 24px;
  }

  .charge-nav nav,
  .charge-actions {
    flex-wrap: wrap;
    justify-content: center;
  }

  .faq-layout,
  .newsletter-section {
    grid-template-columns: 1fr;
  }

  .charge-hero {
    min-height: 760px;
    padding-inline: 24px;
    align-items: flex-start;
  }

  .hero-copy {
    max-width: 640px;
    padding-top: 32px;
    text-align: center;
    justify-self: center;
  }

  .hero-copy p:not(.micro-label) {
    margin-inline: auto;
  }

  .hero-visual img {
    object-position: 58% bottom;
  }

  .metrics-row,
  .station-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .steps-layout {
    width: min(calc(100% - 48px), 860px);
    grid-template-columns: minmax(180px, 1fr) minmax(18vw, 240px) minmax(180px, 1fr);
    padding-top: clamp(250px, 28vw, 320px);
  }

  .step-card p {
    font-size: clamp(10px, 1.2vw, 14px);
  }

  .benefit-grid,
  .plan-grid,
  .review-grid {
    grid-template-columns: 1fr;
  }

  .benefit-grid {
    width: min(calc(100% - 48px), 760px);
    grid-template-columns: 1fr;
    grid-auto-rows: auto;
    gap: 36px;
  }

  .benefit-copy:first-child,
  .benefit-copy:last-child,
  .benefit-image-primary,
  .benefit-image-secondary {
    grid-column: auto;
    grid-row: auto;
  }

  .benefit-image {
    aspect-ratio: 1.08;
  }

  .benefit-image img {
    height: 100%;
  }

  .plan-card:nth-child(2) {
    transform: none;
  }
}

@media (min-width: 921px) and (max-width: 1280px) {
  .benefit-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 44px;
  }
}

@media (max-width: 560px) {
  .charge-nav,
  .metrics-row,
  .center-section,
  .benefits-section,
  .stations-section,
  .reviews-section,
  .faq-section,
  .newsletter-section,
  .charge-footer {
    width: min(100% - 28px, 1180px);
  }

  .charge-nav nav {
    display: none;
  }

  .charge-actions {
    width: 100%;
  }

  .charge-hero {
    min-height: 700px;
    padding: 46px 18px 72px;
  }

  .hero-copy h1 {
    font-size: clamp(46px, 14vw, 66px);
  }

  .hero-copy p:not(.micro-label) {
    font-size: 15px;
  }

  .hero-visual img {
    object-position: 60% bottom;
    opacity: 0.88;
  }

  .hero-note,
  .customer-proof {
    display: none;
  }

  .metrics-row,
  .station-grid {
    grid-template-columns: 1fr;
  }

  .how-heading {
    top: 28px;
    width: min(calc(100vw - 32px), 520px);
  }

  .how-heading p,
  .how-heading h2 {
    font-size: clamp(32px, 10vw, 44px);
  }

  .how-heading span {
    margin-top: 22px;
    font-size: clamp(15px, 4.4vw, 18px);
  }

  .steps-layout {
    width: calc(100% - 24px);
    grid-template-columns: minmax(92px, 1fr) minmax(24vw, 150px) minmax(92px, 1fr);
    gap: 12px;
    padding-top: 220px;
    padding-bottom: 14px;
  }

  .step-card {
    padding-block: 7px;
  }

  .step-card strong {
    margin-bottom: 6px;
    font-size: clamp(20px, 6vw, 28px);
  }

  .step-card h3 {
    margin-bottom: 5px;
    font-size: clamp(11px, 3.4vw, 16px);
  }

  .step-card p {
    font-size: clamp(8px, 2.4vw, 11px);
    line-height: 1.3;
  }

  .metrics-row article {
    padding: 22px 18px;
  }

  .benefit-item {
    padding-left: 0;
  }

  .line-icon {
    position: relative;
    display: grid;
    margin-bottom: 16px;
  }

  .section-heading:not(.how-heading) p,
  .section-heading:not(.how-heading) h2 {
    font-size: clamp(32px, 9vw, 44px);
  }

  .section-heading:not(.how-heading) span {
    margin-top: 24px;
    font-size: 15px;
  }

  .newsletter-section form {
    flex-direction: column;
    border-radius: 18px;
    padding: 6px;
  }

  .newsletter-section input,
  .newsletter-section button {
    min-height: 44px;
  }
}
</style>

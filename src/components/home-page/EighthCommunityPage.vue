<script setup lang="ts">
defineProps<{
  active: boolean
  dark?: boolean
}>()

const topCards = [
  { color: '#f3a45f', size: 'large', y: 0, r: -2 },
  { color: '#86b95f', size: 'medium', y: 32, r: 4 },
  { color: '#8d25ff', size: 'medium', y: 48, r: -7 },
  { color: '#aeb2be', size: 'large', y: 2, r: 2 },
  { color: '#cab8b1', size: 'large', y: -24, r: 1 },
  { color: '#d9d0f8', size: 'medium', y: 4, r: -3 },
  { color: '#e51f38', size: 'large', y: 38, r: 4 },
  { color: '#939aa9', size: 'large', y: 62, r: -6 },
  { color: '#f4dc20', size: 'medium', y: 30, r: 8 },
  { color: '#ff773c', size: 'medium', y: 58, r: -3 },
  { color: '#55a87b', size: 'large', y: 70, r: 5 }
]

const bottomCards = [
  { color: '#7a5bff', size: 'medium', y: 34, r: 5 },
  { color: '#348edb', size: 'large', y: 8, r: -4 },
  { color: '#ff6b46', size: 'medium', y: -14, r: 2 },
  { color: '#7c838a', size: 'large', y: 10, r: -5 },
  { color: '#101014', size: 'large', y: 56, r: 3 },
  { color: '#d7cbb0', size: 'medium', y: 82, r: -4 },
  { color: '#bd8fd9', size: 'large', y: 52, r: 6 },
  { color: '#2e94bf', size: 'large', y: 18, r: -2 },
  { color: '#779675', size: 'medium', y: 36, r: 3 },
  { color: '#f47f45', size: 'large', y: 6, r: 8 },
  { color: '#b2d5cd', size: 'large', y: -10, r: -3 }
]

const topLoopCards = [...topCards, ...topCards]
const bottomLoopCards = [...bottomCards, ...bottomCards]
</script>

<template>
  <section class="eighth-page" :class="{ 'is-active': active, 'is-dark-theme': dark }" aria-labelledby="eighth-title">
    <div class="marquee-row top-row" aria-hidden="true">
      <div class="marquee-track">
        <div v-for="setIndex in 2" :key="`top-set-${setIndex}`" class="marquee-set">
          <span
            v-for="(card, index) in topLoopCards"
            :key="`top-${setIndex}-${index}`"
            class="floating-card"
            :class="card.size"
            :style="{ '--card-color': card.color, '--card-y': `${card.y}px`, '--card-r': `${card.r}deg` }"
          >
            <span class="card-index">{{ (index % topCards.length) + 1 }}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="community-copy">
      <span class="tiny-mark" aria-hidden="true">子</span>
      <h2 id="eighth-title">You will find yourself<br />among us</h2>
      <p>Dive into a dynamic community where artists<br />and buyers seamlessly merge.</p>
    </div>

    <div class="marquee-row bottom-row" aria-hidden="true">
      <div class="marquee-track reverse">
        <div v-for="setIndex in 2" :key="`bottom-set-${setIndex}`" class="marquee-set">
          <span
            v-for="(card, index) in bottomLoopCards"
            :key="`bottom-${setIndex}-${index}`"
            class="floating-card"
            :class="card.size"
            :style="{ '--card-color': card.color, '--card-y': `${card.y}px`, '--card-r': `${card.r}deg` }"
          >
            <span class="card-index">{{ (index % bottomCards.length) + 1 }}</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.eighth-page {
  position: absolute;
  inset: 94px 0 0;
  z-index: 13;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.025) 1px, transparent 1px),
    linear-gradient(rgba(0, 0, 0, 0.018) 1px, transparent 1px),
    #f7f3ed;
  background-size: 72px 72px;
  color: #15161a;
  opacity: 0;
  pointer-events: none;
  transition: opacity 340ms linear, background-color 220ms ease, color 220ms ease;
}

.eighth-page.is-dark-theme {
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    #111114;
  color: #f7f3ed;
}

.eighth-page.is-active {
  opacity: 1;
  pointer-events: auto;
}

.marquee-row {
  position: absolute;
  left: 0;
  width: 100%;
  overflow: visible;
  opacity: 0;
  transform: translateY(26px);
}

.is-active .marquee-row {
  animation: eighth-row-in 780ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.top-row {
  top: clamp(34px, 5vh, 64px);
  height: clamp(156px, 20vh, 214px);
}

.bottom-row {
  bottom: clamp(22px, 5.4vh, 58px);
  height: clamp(166px, 23vh, 246px);
}

.marquee-track {
  --marquee-gap: clamp(34px, 4.4vw, 76px);

  display: flex;
  width: max-content;
  animation: eighth-scroll-left 28s linear infinite;
  will-change: transform;
}

.marquee-track.reverse {
  animation-name: eighth-scroll-right;
}

.marquee-set {
  display: flex;
  flex: 0 0 auto;
  gap: var(--marquee-gap);
  min-width: 100vw;
  margin-right: var(--marquee-gap);
}

.floating-card {
  position: relative;
  display: block;
  flex: 0 0 auto;
  width: clamp(58px, 5.2vw, 88px);
  aspect-ratio: 1;
  border-radius: 18px;
  background:
    radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.62), transparent 0 20%, transparent 48%),
    linear-gradient(145deg, rgba(255, 255, 255, 0.28), rgba(0, 0, 0, 0.12)),
    var(--card-color);
  box-shadow: 0 20px 38px rgba(30, 32, 38, 0.12);
  transform: translateY(var(--card-y)) rotate(var(--card-r));
}

.floating-card.large {
  width: clamp(70px, 6.4vw, 108px);
  border-radius: 20px;
}

.card-index {
  position: absolute;
  right: 10px;
  bottom: 8px;
  display: grid;
  min-width: 22px;
  height: 22px;
  padding-inline: 6px;
  place-items: center;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.84);
  color: rgba(21, 22, 26, 0.78);
  font-size: 12px;
  line-height: 1;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(21, 22, 26, 0.12);
}

.community-copy {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  width: min(92vw, 720px);
  background: transparent;
  text-align: center;
  transform: translate(-50%, -50%);
  opacity: 0;
}

.is-active .community-copy {
  animation: eighth-copy-in 860ms cubic-bezier(0.16, 1, 0.3, 1) 140ms forwards;
}

.tiny-mark {
  display: inline-grid;
  width: 28px;
  height: 28px;
  margin-bottom: 28px;
  place-items: center;
  border: 1px solid rgba(21, 22, 26, 0.18);
  border-radius: 50%;
  color: rgba(21, 22, 26, 0.72);
  font-size: 13px;
  font-weight: 800;
}

.eighth-page.is-dark-theme .tiny-mark {
  border-color: rgba(247, 243, 237, 0.24);
  color: rgba(247, 243, 237, 0.74);
}

.community-copy h2 {
  margin: 0;
  background: transparent;
  color: #15161a;
  font-size: clamp(48px, 5.2vw, 88px);
  line-height: 0.98;
  font-weight: 900;
  letter-spacing: 0;
  -webkit-text-fill-color: currentColor;
  background-clip: border-box;
  -webkit-background-clip: border-box;
}

.eighth-page.is-dark-theme .community-copy h2 {
  color: #f7f3ed;
}

.community-copy p {
  margin: 26px 0 0;
  background: transparent;
  color: rgba(21, 22, 26, 0.72);
  font-size: clamp(14px, 1vw, 17px);
  line-height: 1.65;
  font-weight: 600;
  -webkit-text-fill-color: currentColor;
  background-clip: border-box;
  -webkit-background-clip: border-box;
}

.eighth-page.is-dark-theme .community-copy p {
  color: rgba(247, 243, 237, 0.72);
}

.community-copy p::first-letter {
  color: inherit;
}

@keyframes eighth-scroll-left {
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes eighth-scroll-right {
  from {
    transform: translate3d(-50%, 0, 0);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes eighth-row-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes eighth-copy-in {
  from {
    opacity: 0;
    transform: translate(-50%, -46%) scale(0.98);
    filter: blur(10px);
  }

  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
    filter: blur(0);
  }
}

@media (max-width: 900px) {
  .eighth-page {
    inset: 78px 0 0;
  }

  .top-row {
    top: 24px;
  }

  .bottom-row {
    bottom: 8px;
  }

  .marquee-track {
    --marquee-gap: 30px;

    animation-duration: 24s;
  }
}

@media (max-width: 560px) {
  .top-row {
    height: 128px;
  }

  .bottom-row {
    height: 142px;
  }

  .community-copy h2 {
    font-size: 42px;
  }

  .community-copy p {
    margin-top: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track,
  .is-active .marquee-row,
  .is-active .community-copy {
    animation-duration: 1ms;
    animation-iteration-count: 1;
  }
}
</style>

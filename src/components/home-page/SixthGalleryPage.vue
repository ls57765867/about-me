<script setup lang="ts">
import portraitImage from '../../assets/sixth-gallery-portrait.png'

defineProps<{
  active: boolean
  dark?: boolean
}>()

const toolItems = [
  { label: 'Figma', mark: 'F', tone: 'tool-figma' },
  { label: 'Codex', mark: 'C', tone: 'tool-codex' },
  { label: 'Ps', mark: 'Ps', tone: 'tool-ps' }
]

const galleryCards = [
  { className: 'card-a', tone: '#c9d2ee' },
  { className: 'card-b', tone: '#eeeeea' },
  { className: 'card-c', tone: '#f28a45' },
  { className: 'card-d', tone: '#cfd4e5' },
  { className: 'card-e', tone: '#ffdce4' },
  { className: 'card-f', tone: '#293046' },
  { className: 'card-g', tone: '#f4f0e8' },
  { className: 'card-h', tone: '#e8f3fb' },
  { className: 'card-i', tone: '#0b7163' },
  { className: 'card-j', tone: '#f6a329' },
  { className: 'card-k', tone: '#65b99c' },
  { className: 'card-l', tone: '#d9d9d9' },
  { className: 'card-m', tone: '#bfc6cf' },
  { className: 'card-n', tone: '#23a8a7' }
]
</script>

<template>
  <section class="sixth-page" :class="{ 'is-active': active, 'is-dark-theme': dark }" aria-labelledby="sixth-title">
    <h2 id="sixth-title" class="sr-only">AI 创作作品墙</h2>

    <div class="tool-dock" aria-label="创作工具">
      <span v-for="tool in toolItems" :key="tool.label" class="tool-icon" :class="tool.tone">
        <span>{{ tool.mark }}</span>
      </span>
    </div>

    <div class="gallery-stage" aria-hidden="true">
      <span
        v-for="(card, index) in galleryCards"
        :key="card.className"
        class="gallery-card"
        :class="card.className"
        :style="{ '--card-tone': card.tone, '--card-index': index }"
      >
        <span></span>
      </span>

      <article class="featured-art-card">
        <img :src="portraitImage" alt="" />
        <span class="like-pill">Like</span>
        <span class="artist-tag">@artist</span>
        <div class="artist-meta">
          <span></span>
          <strong>Trisha Woodward</strong>
          <small>from ArtRoss</small>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sixth-page {
  position: absolute;
  inset: 94px 0 0;
  z-index: 11;
  overflow: hidden;
  background: #fbfbfa;
  color: #111;
  opacity: 0;
  pointer-events: none;
  transition: opacity 320ms linear, background-color 220ms ease, color 220ms ease;
}

.sixth-page.is-dark-theme {
  background: #111114;
  color: #f7f3ed;
}

.sixth-page.is-dark-theme .tool-dock {
  background: rgba(255, 255, 255, 0.1);
}

.sixth-page.is-dark-theme .tool-icon:not(.tool-figma, .tool-codex, .tool-ps) {
  background: rgba(255, 255, 255, 0.14);
  color: #f7f3ed;
}

.sixth-page.is-active {
  opacity: 1;
  pointer-events: auto;
}

.tool-dock {
  position: absolute;
  left: 50%;
  top: clamp(116px, 19vh, 210px);
  z-index: 3;
  display: flex;
  align-items: end;
  gap: 11px;
  padding: 10px 15px 12px;
  border-radius: 0 0 16px 16px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 20px 46px rgba(18, 22, 28, 0.12);
  opacity: 0;
  transform: translate3d(-50%, -18px, 0) scale(0.92);
  backdrop-filter: blur(18px);
  backface-visibility: hidden;
  will-change: transform, opacity;
}

.is-active .tool-dock {
  animation: tool-dock-flow 2.35s cubic-bezier(0.2, 0.86, 0.2, 1) forwards;
}

.tool-icon {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 14px 28px rgba(10, 14, 20, 0.1);
  color: #111;
  font-size: 15px;
  font-weight: 900;
}

.tool-icon:nth-child(2) {
  width: 74px;
  height: 74px;
  border-radius: 22px;
  font-size: 25px;
}

.tool-figma {
  background: linear-gradient(145deg, #fb7a43, #a85cff);
  color: #fff;
}

.tool-codex {
  background: linear-gradient(145deg, #ff9b35, #f06417);
  color: #fff;
}

.tool-ps {
  background: #101f4f;
  color: #67d8ff;
}

.gallery-stage {
  position: absolute;
  inset: 0;
}

.featured-art-card {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  width: clamp(310px, 25vw, 470px);
  aspect-ratio: 0.88;
  overflow: hidden;
  border-radius: 38px;
  background: #f36a08;
  box-shadow: 0 28px 80px rgba(18, 22, 28, 0.18);
  contain: layout paint;
  opacity: 0;
  transform: translate3d(-50%, 58vh, 0) scale(2.86);
  backface-visibility: hidden;
  will-change: transform, opacity;
}

.is-active .featured-art-card {
  animation: featured-card-flow 2.9s cubic-bezier(0.2, 0.86, 0.2, 1) 0.18s forwards;
}

.featured-art-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  transform: translateZ(0);
  backface-visibility: hidden;
}

.like-pill,
.artist-tag,
.artist-meta {
  position: absolute;
  opacity: 0;
}

.is-active .like-pill,
.is-active .artist-tag,
.is-active .artist-meta {
  animation: overlay-pop 520ms ease-out 2.72s forwards;
}

.like-pill {
  right: 34px;
  top: 34px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  padding: 14px 22px;
  color: #3d2a21;
  font-size: 16px;
  font-weight: 900;
}

.like-pill::before {
  margin-right: 8px;
  content: "♥";
}

.artist-tag {
  left: 72px;
  top: 34%;
  border-radius: 18px 18px 18px 4px;
  background: rgba(191, 56, 13, 0.88);
  padding: 10px 16px;
  color: #fff;
  font-size: 18px;
  font-weight: 900;
  transform: rotate(-7deg);
}

.artist-meta {
  left: 40px;
  bottom: 38px;
  display: grid;
  grid-template-columns: 54px 1fr;
  column-gap: 16px;
  align-items: center;
  color: #fff;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.34);
}

.artist-meta span {
  grid-row: 1 / 3;
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
}

.artist-meta strong {
  font-size: 20px;
  line-height: 1.1;
}

.artist-meta small {
  color: rgba(255, 255, 255, 0.82);
  font-size: 15px;
  font-weight: 800;
}

.gallery-card {
  position: absolute;
  width: clamp(150px, 14vw, 250px);
  aspect-ratio: 0.86;
  overflow: hidden;
  border-radius: 28px;
  background: var(--card-tone);
  opacity: 0;
  transform: translate3d(0, 70px, 0) scale(0.86);
  box-shadow: 0 10px 28px rgba(18, 22, 28, 0);
  backface-visibility: hidden;
  contain: layout paint;
  will-change: transform, opacity;
}

.gallery-card::before {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 72% 30%, rgba(255, 255, 255, 0.72), transparent 0 18%),
    linear-gradient(145deg, rgba(255, 255, 255, 0.46), rgba(255, 255, 255, 0));
  content: "";
}

.gallery-card span {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 48%;
  height: 62%;
  border-radius: 999px 999px 28px 28px;
  background: rgba(255, 255, 255, 0.42);
  transform: translateX(-50%);
}

.is-active .gallery-card {
  animation: gallery-card-in 720ms cubic-bezier(0.18, 0.82, 0.24, 1) forwards;
  animation-delay: calc(2.36s + var(--card-index) * 42ms);
}

.card-a { left: 5%; top: -1%; }
.card-b { left: 19%; top: -3%; }
.card-c { left: 38%; top: -7%; }
.card-d { right: 24%; top: -5%; }
.card-e { right: 6%; top: -1%; }
.card-f { left: 5%; top: 36%; }
.card-g { left: 20%; top: 34%; }
.card-h { right: 20%; top: 34%; }
.card-i { right: 5%; top: 36%; }
.card-j { left: 5%; bottom: -9%; }
.card-k { left: 20%; bottom: -12%; }
.card-l { left: 39%; bottom: -14%; }
.card-m { right: 22%; bottom: -12%; }
.card-n { right: 5%; bottom: -9%; }

@keyframes tool-dock-flow {
  0% {
    opacity: 0;
    transform: translate3d(-50%, -18px, 0) scale(0.92);
  }
  22%,
  58% {
    opacity: 1;
    transform: translate3d(-50%, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate3d(-50%, -46px, 0) scale(0.86);
  }
}

@keyframes featured-card-flow {
  0% {
    opacity: 0;
    border-radius: 44px;
    transform: translate3d(-50%, 58vh, 0) scale(2.86);
  }
  18% {
    opacity: 1;
    transform: translate3d(-50%, 52vh, 0) scale(3.04);
  }
  52% {
    opacity: 1;
    transform: translate3d(-50%, 52vh, 0) scale(3.04);
  }
  100% {
    opacity: 1;
    border-radius: 38px;
    transform: translate3d(-50%, -50%, 0) scale(1);
  }
}

@keyframes gallery-card-in {
  0% {
    opacity: 0;
    box-shadow: 0 10px 28px rgba(18, 22, 28, 0);
    transform: translate3d(0, 70px, 0) scale(0.86);
  }
  72% {
    opacity: 1;
    box-shadow: 0 10px 28px rgba(18, 22, 28, 0);
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    opacity: 1;
    box-shadow: 0 20px 56px rgba(18, 22, 28, 0.1);
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes overlay-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (width <= 900px) {
  .sixth-page {
    top: 86px;
  }

  .tool-dock {
    top: 52px;
    gap: 10px;
  }

  .tool-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    font-size: 15px;
  }

  .tool-icon:nth-child(2) {
    width: 68px;
    height: 68px;
    border-radius: 20px;
    font-size: 23px;
  }

  .featured-art-card {
    width: min(76vw, 390px);
  }

  .gallery-card {
    width: clamp(108px, 23vw, 180px);
    border-radius: 22px;
  }

  .card-a { left: -4%; top: 2%; }
  .card-b { left: 25%; top: -5%; }
  .card-c { display: none; }
  .card-d { right: 25%; top: -5%; }
  .card-e { right: -4%; top: 2%; }
  .card-f { left: -6%; top: 34%; }
  .card-g { left: 13%; top: 54%; }
  .card-h { right: 13%; top: 54%; }
  .card-i { right: -6%; top: 34%; }
  .card-j { left: -5%; bottom: -5%; }
  .card-k { left: 24%; bottom: -10%; }
  .card-l { display: none; }
  .card-m { right: 24%; bottom: -10%; }
  .card-n { right: -5%; bottom: -5%; }
}

@media (width <= 560px) {
  .sixth-page {
    top: 78px;
  }

  .tool-dock {
    top: 30px;
    padding: 10px 12px 12px;
  }

  .featured-art-card {
    width: min(82vw, 330px);
    border-radius: 28px;
  }

  .gallery-card {
    width: 118px;
    border-radius: 20px;
  }

  .like-pill {
    right: 18px;
    top: 18px;
    padding: 10px 14px;
    font-size: 13px;
  }

  .artist-tag {
    left: 28px;
    font-size: 14px;
  }

  .artist-meta {
    left: 22px;
    bottom: 22px;
  }
}
</style>

<script setup lang="ts">
import { motion } from 'motion-v'

type PortfolioCard = {
  title: string
  label: string
  color: string
  x: number
  y: number
  r: number
  showcaseX: number
  showcaseY: number
  showcaseR: number
}

defineProps<{
  pageStep: number
  isShowcase: boolean
  isStandalonePage: boolean
  cards: PortfolioCard[]
  cardCount: number
  initialY: number
  getCardAnimate: (card: PortfolioCard, index: number) => any
  getCardTransition: (index: number) => any
}>()
</script>

<template>
  <motion.div
    class="showcase-copy"
    :initial="{ opacity: 0, y: 28, filter: 'blur(10px)' }"
    :animate="isShowcase ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 28, filter: 'blur(10px)' }"
    :transition="{ duration: 0.9, delay: isShowcase ? 0.72 : 0, ease: [0.16, 1, 0.3, 1] }"
  >
    <p>CREATIVE PORTFOLIO</p>
    <h2>把灵感整理成<br /><span>可以被看见的作品。</span></h2>
    <small>
      从视觉气质、交互节奏到最终落地，我更在意作品本身是否有记忆点，也是否能清楚地表达人的想法。
    </small>
  </motion.div>

  <div class="card-fan" :class="{ 'is-hidden': isStandalonePage }" aria-label="作品预览">
    <motion.article
      v-for="(card, index) in cards"
      :key="card.title"
      class="portfolio-card"
      :style="{ zIndex: index + 1, backgroundColor: card.color }"
      :initial="{ x: 0, y: initialY, rotate: 0, scale: 0.96, opacity: 0 }"
      :animate="getCardAnimate(card, index)"
      :transition="getCardTransition(index)"
    >
      <span v-if="index === cardCount - 1 && pageStep === 0" class="click-tag">@点击</span>
      <div>
        <span>{{ card.label }}</span>
        <strong>{{ card.title }}</strong>
      </div>
    </motion.article>
  </div>

  <p class="hero-copy" :class="{ 'is-hidden': pageStep !== 0 }">
    我专注于品牌视觉、网页设计与产品体验，把想法整理成清晰、好看、可落地的数字作品。
  </p>

  <div class="hero-buttons" :class="{ 'is-hidden': pageStep !== 0 }">
    <a class="primary-button" href="#">查看作品</a>
    <a class="secondary-button" href="mailto:hello@example.com">联系我</a>
  </div>
</template>

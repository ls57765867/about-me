<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AppPortfolioPages from '../components/home-page/AppPortfolioPages.vue'
import EighthCommunityPage from '../components/home-page/EighthCommunityPage.vue'
import PortfolioIntroShowcase from '../components/home-page/PortfolioIntroShowcase.vue'
import ProjectCarouselPage from '../components/home-page/ProjectCarouselPage.vue'
import SeventhProfilePage from '../components/home-page/SeventhProfilePage.vue'
import SixthGalleryPage from '../components/home-page/SixthGalleryPage.vue'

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

const navItems = ['作品', '经历', '服务', '联系']

const portfolioCards: PortfolioCard[] = [
  {
    title: '品牌视觉',
    label: 'VISUAL',
    color: '#d83f3f',
    x: -390,
    y: 54,
    r: -11,
    showcaseX: 126,
    showcaseY: 18,
    showcaseR: -1
  },
  {
    title: '网页设计',
    label: 'WEB',
    color: '#7aa4f8',
    x: -250,
    y: -10,
    r: -4,
    showcaseX: 272,
    showcaseY: 88,
    showcaseR: 1
  },
  {
    title: '交互原型',
    label: 'UI/UX',
    color: '#f6c845',
    x: -104,
    y: 28,
    r: -1,
    showcaseX: 424,
    showcaseY: 148,
    showcaseR: 2
  },
  {
    title: '内容创作',
    label: 'CONTENT',
    color: '#f3a5a0',
    x: 48,
    y: 14,
    r: 2,
    showcaseX: 574,
    showcaseY: 210,
    showcaseR: 1
  },
  {
    title: '产品落地',
    label: 'PRODUCT',
    color: '#1f1f1f',
    x: 208,
    y: 18,
    r: 5,
    showcaseX: 724,
    showcaseY: 276,
    showcaseR: 2
  },
  {
    title: '长期合作',
    label: 'PARTNER',
    color: '#247b56',
    x: 374,
    y: 44,
    r: 8,
    showcaseX: 874,
    showcaseY: 338,
    showcaseR: 1
  }
]

const pageLabels = [
  '进入作品展示',
  '进入项目轮播',
  '进入近期 App 作品集',
  '进入 App 文件夹',
  '进入 AI 创作作品墙',
  '进入个人介绍页',
  '进入社区展示页'
]

const viewportWidth = ref(1200)
const viewportHeight = ref(900)
const pageStep = ref(0)
const hasIntroPlayed = ref(false)
const isDarkTheme = ref(false)
const transitionMode = ref<'intro' | 'to-showcase' | 'direct'>('intro')
const lastWheelAt = ref(0)
const previousCards = ref(
  portfolioCards.map(card => ({
    x: card.x,
    y: card.y,
    r: card.r
  }))
)
const randomOffsets = portfolioCards.map(() => ({
  x: Math.round((Math.random() - 0.5) * 34),
  y: Math.round((Math.random() - 0.5) * 22),
  r: Number(((Math.random() - 0.5) * 20).toFixed(1))
}))

const isShowcase = computed(() => pageStep.value === 1)
const isThirdPage = computed(() => pageStep.value === 2)
const isFourthPage = computed(() => pageStep.value === 3)
const isFifthPage = computed(() => pageStep.value === 4)
const isSixthPage = computed(() => pageStep.value === 5)
const isSeventhPage = computed(() => pageStep.value === 6)
const isEighthPage = computed(() => pageStep.value === 7)
const isStandalonePage = computed(() => pageStep.value >= 2)
const scrollCueLabel = computed(() => pageLabels[pageStep.value] ?? pageLabels[pageLabels.length - 1])

const initialY = computed(() => -Math.max(520, viewportHeight.value * 0.68))
const stackPoint = computed(() => {
  if (viewportWidth.value <= 560) {
    return { x: -72, y: 0 }
  }

  if (viewportWidth.value <= 900) {
    return { x: -128, y: 0 }
  }

  return { x: -230, y: 0 }
})
const showcaseShiftX = computed(() => {
  if (viewportWidth.value <= 560) {
    return -44
  }

  if (viewportWidth.value <= 900) {
    return -96
  }

  return -260
})

const cardTransforms = computed<PortfolioCard[]>(() => {
  const width = viewportWidth.value
  const scale = width <= 560 ? 0.34 : width <= 900 ? 0.48 : 1
  const mobileShowcase = [
    { x: -136, y: 122 },
    { x: -82, y: 138 },
    { x: -28, y: 154 },
    { x: 26, y: 170 },
    { x: 80, y: 186 },
    { x: 134, y: 202 }
  ]
  const tabletShowcase = [
    { x: -250, y: 180 },
    { x: -150, y: 198 },
    { x: -50, y: 216 },
    { x: 50, y: 234 },
    { x: 150, y: 252 },
    { x: 250, y: 270 }
  ]

  return portfolioCards.map((card, index) => ({
    ...card,
    x: Math.round((card.x + randomOffsets[index].x) * scale),
    y: Math.round((card.y + randomOffsets[index].y) * scale),
    r: Number((card.r + randomOffsets[index].r).toFixed(1)),
    showcaseX: width <= 560
      ? mobileShowcase[index].x
      : width <= 900
        ? tabletShowcase[index].x
        : Math.round(card.showcaseX * scale + showcaseShiftX.value),
    showcaseY: width <= 560
      ? mobileShowcase[index].y
      : width <= 900
        ? tabletShowcase[index].y
        : Math.round(card.showcaseY * scale),
    showcaseR: card.showcaseR
  }))
})

function updateViewport() {
  viewportWidth.value = window.innerWidth
  viewportHeight.value = window.innerHeight
}

function toggleTheme() {
  isDarkTheme.value = !isDarkTheme.value
}

function goToPage(step: number) {
  if (step === 1 && pageStep.value === 0) {
    previousCards.value = cardTransforms.value.map(card => ({
      x: card.x,
      y: card.y,
      r: card.r
    }))
    transitionMode.value = 'to-showcase'
  } else {
    transitionMode.value = 'direct'
  }

  hasIntroPlayed.value = true
  pageStep.value = step
}

function handleWheel(event: WheelEvent) {
  const now = Date.now()

  if (now - lastWheelAt.value < 760) {
    return
  }

  if (event.deltaY > 12) {
    lastWheelAt.value = now
    goToPage(Math.min(7, pageStep.value + 1))
    return
  }

  if (event.deltaY < -12) {
    lastWheelAt.value = now
    goToPage(Math.max(0, pageStep.value - 1))
  }
}

function getCardAnimate(card: PortfolioCard, index: number) {
  if (isStandalonePage.value) {
    return { x: viewportWidth.value * 0.34, y: viewportHeight.value * 0.44, rotate: 0, scale: 0.9, opacity: 0 }
  }

  if (pageStep.value === 1) {
    if (transitionMode.value !== 'to-showcase') {
      return {
        x: card.showcaseX,
        y: card.showcaseY,
        rotate: card.showcaseR,
        scale: 1,
        opacity: 1
      }
    }

    const previousCard = previousCards.value[index] || { x: card.x, y: card.y, r: card.r }

    return {
      x: [previousCard.x, stackPoint.value.x, card.showcaseX],
      y: [previousCard.y, stackPoint.value.y, card.showcaseY],
      rotate: [previousCard.r, 0, card.showcaseR],
      scale: [1, 1, 1],
      opacity: 1
    }
  }

  if (hasIntroPlayed.value) {
    return { x: card.x, y: card.y, rotate: card.r, scale: 1, opacity: 1 }
  }

  return {
    x: [0, 0, card.x],
    y: [initialY.value, card.y, card.y],
    rotate: [0, 0, card.r],
    scale: [0.96, 1, 1],
    opacity: [0, 1, 1]
  }
}

function getCardTransition(index: number) {
  if (pageStep.value === 2) {
    return {
      duration: 0.72,
      delay: index * 0.025,
      ease: [0.16, 1, 0.3, 1]
    }
  }

  if (pageStep.value === 1 && transitionMode.value === 'to-showcase') {
    return {
      duration: 1.28,
      delay: index * 0.018,
      times: [0, 0.38, 1],
      ease: [0.24, 0.82, 0.24, 1]
    }
  }

  if (hasIntroPlayed.value) {
    return {
      duration: 0.9,
      delay: index * 0.025,
      ease: [0.16, 1, 0.3, 1]
    }
  }

  return {
    duration: 2.5,
    delay: 0.04 + index * 0.035,
    times: [0, 0.62, 1],
    ease: [0.16, 1, 0.3, 1]
  }
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
  window.addEventListener('wheel', handleWheel, { passive: true })
  window.setTimeout(() => {
    hasIntroPlayed.value = true
  }, 2900)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateViewport)
  window.removeEventListener('wheel', handleWheel)
})
</script>

<template>
  <main class="personal-site" :class="{ 'is-dark-theme': isDarkTheme }">
    <header class="topbar">
      <a class="brand" href="#" aria-label="回到首页">
        <span class="brand-mark">L</span>
        <span>李想作品集</span>
      </a>

      <nav class="nav-links" aria-label="主导航">
        <a v-for="item in navItems" :key="item" href="#works">{{ item }}</a>
      </nav>

      <div class="nav-actions" aria-label="快捷操作">
        <button type="button" aria-label="个人资料">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>
        <button
          type="button"
          class="theme-toggle"
          :aria-label="isDarkTheme ? '切换为亮色主题' : '切换为暗色主题'"
          :aria-pressed="isDarkTheme"
          @click="toggleTheme"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.64 5.64l1.56 1.56M16.8 16.8l1.56 1.56M18.36 5.64 16.8 7.2M7.2 16.8l-1.56 1.56M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </header>

    <section class="hero-section" aria-labelledby="hero-title">
      <h1 id="hero-title" class="sr-only">个人作品展示页</h1>

      <PortfolioIntroShowcase
        :page-step="pageStep"
        :is-showcase="isShowcase"
        :is-standalone-page="isStandalonePage"
        :cards="cardTransforms"
        :card-count="portfolioCards.length"
        :initial-y="initialY"
        :get-card-animate="getCardAnimate"
        :get-card-transition="getCardTransition"
      />

      <ProjectCarouselPage :active="isThirdPage" :viewport-height="viewportHeight" />
      <AppPortfolioPages
        :active-fourth="isFourthPage"
        :active-fifth="isFifthPage"
        :viewport-width="viewportWidth"
        :viewport-height="viewportHeight"
      />
      <SixthGalleryPage :active="isSixthPage" :dark="isDarkTheme" />
      <SeventhProfilePage :active="isSeventhPage" :dark="isDarkTheme" />
      <EighthCommunityPage :active="isEighthPage" :dark="isDarkTheme" />

      <button
        class="scroll-cue"
        :class="{ 'is-hidden': isEighthPage }"
        type="button"
        :aria-label="scrollCueLabel"
        @click="goToPage(Math.min(7, pageStep + 1))"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </section>
  </main>
</template>

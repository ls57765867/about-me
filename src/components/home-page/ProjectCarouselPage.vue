<script setup lang="ts">
import { computed, ref } from 'vue'
import { motion } from 'motion-v'

const props = defineProps<{
  active: boolean
  viewportHeight: number
}>()

const activeBanner = ref(0)
const banners = [
  { title: '视觉实验', label: 'Visual Study', color: '#f36f49' },
  { title: '交互片段', label: 'Interaction', color: '#7aa4f8' },
  { title: '品牌系统', label: 'Brand System', color: '#247b56' }
]

const bannerInitialY = computed(() => Math.max(520, props.viewportHeight * 0.72))

function nextBanner() {
  activeBanner.value = (activeBanner.value + 1) % banners.length
}

function prevBanner() {
  activeBanner.value = (activeBanner.value - 1 + banners.length) % banners.length
}
</script>

<template>
  <motion.section
    class="third-page"
    :initial="{ opacity: 0 }"
    :animate="active ? { opacity: 1 } : { opacity: 0 }"
    :transition="{ duration: 0.3, ease: 'linear' }"
    aria-labelledby="third-title"
  >
    <motion.div
      class="third-heading"
      :initial="{ opacity: 0 }"
      :animate="active ? { opacity: 1 } : { opacity: 0 }"
      :transition="{ duration: 0.75, delay: active ? 0.12 : 0, ease: 'linear' }"
    >
      <p>精选项目合集</p>
      <h2 id="third-title">通往创意现场的入口。</h2>
    </motion.div>

    <div class="banner-carousel">
      <motion.div
        class="banner-panel"
        :key="activeBanner"
        :style="{ backgroundColor: banners[activeBanner].color }"
        :initial="{ opacity: 0, y: bannerInitialY }"
        :animate="active ? { opacity: 1, y: 0 } : { opacity: 0, y: bannerInitialY }"
        :transition="{ duration: 0.68, delay: active ? 0.1 : 0, ease: [0.2, 0.86, 0.22, 1] }"
      >
        <div class="banner-brand">
          <span></span>
          <span></span>
        </div>

        <div class="banner-copy">
          <p>{{ banners[activeBanner].label }}</p>
          <strong>{{ banners[activeBanner].title }}</strong>
        </div>

        <div class="banner-dots" aria-label="轮播分页">
          <button
            v-for="(_, index) in banners"
            :key="index"
            type="button"
            :class="{ active: activeBanner === index }"
            :aria-label="`切换到第 ${index + 1} 张`"
            @click="activeBanner = index"
          ></button>
        </div>

        <div class="banner-controls">
          <button type="button" aria-label="上一张" @click="prevBanner">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button type="button" aria-label="下一张" @click="nextBanner">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </motion.div>
    </div>
  </motion.section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { motion } from 'motion-v'

type ProfileCard = {
  name: string
  role: string
  tone: string
  accent: string
  r: number
  featured?: boolean
  textOnly?: boolean
}

const props = defineProps<{
  activeFourth: boolean
  activeFifth: boolean
  viewportWidth: number
  viewportHeight: number
}>()

const fourthPageRef = ref<HTMLElement | { $el?: HTMLElement } | null>(null)
const profileStageRef = ref<HTMLElement | null>(null)
const folderBodyRef = ref<HTMLElement | null>(null)
const folderGridRef = ref<HTMLElement | null>(null)
const folderSlotRefs = ref<HTMLElement[]>([])
const layoutVersion = ref(0)

const profileCards: ProfileCard[] = [
  { name: 'Mia Chen', role: '视觉设计师 / 品牌系统', tone: '#edf0ee', accent: '#d83f3f', r: -8 },
  { name: '近期 App 作品集', role: '移动端界面、组件系统与交互探索。', tone: '#ffffff', accent: '#35d655', r: -2, featured: true, textOnly: true },
  { name: 'Noah Lin', role: '产品体验 / 原型设计', tone: '#f1eee8', accent: '#f6a21a', r: 4 },
  { name: 'Ava Zhou', role: '内容视觉 / 创意方向', tone: '#d9efe4', accent: '#247b56', r: 1 },
  { name: 'Leo Wang', role: '品牌活动 / 海报设计', tone: '#ffd04d', accent: '#1f1f1f', r: -3 },
  { name: 'Iris Xu', role: '编辑设计 / 社媒模板', tone: '#f36f49', accent: '#7aa4f8', r: 3 },
  { name: 'Kai Song', role: '实验视觉 / 动效页面', tone: '#176df5', accent: '#ffffff', r: 0 }
]

const folderCards = computed(() => profileCards.filter(card => !card.featured))
const iconDrops = [
  { type: 'pen', startX: -120, x: 86, y: 0, bounceX: 72, bounceY: -38, r: -8 },
  { type: 'image', startX: 180, x: 0, y: 116, bounceX: 34, bounceY: -30, r: 10 },
  { type: 'colors', startX: -40, x: 112, y: 118, bounceX: 144, bounceY: -44, r: -14 },
  { type: 'command', startX: 300, x: 252, y: 142, bounceX: 226, bounceY: -32, r: 6 },
  { type: 'shapes', startX: 30, x: 414, y: 104, bounceX: 366, bounceY: -54, r: 16 },
  { type: 'pencil', startX: 230, x: 44, y: 220, bounceX: 76, bounceY: -28, r: -18 },
  { type: 'layers', startX: -100, x: 178, y: 226, bounceX: 152, bounceY: -34, r: 12 },
  { type: 'spark', startX: 420, x: 326, y: 232, bounceX: 356, bounceY: -42, r: -10 }
]

function setFolderSlotRef(element: Element | { $el?: HTMLElement } | null, index: number) {
  if (element instanceof HTMLElement) {
    folderSlotRefs.value[index] = element
    return
  }

  const componentElement = (element as { $el?: unknown } | null)?.$el

  if (componentElement instanceof HTMLElement) {
    folderSlotRefs.value[index] = componentElement
  }
}

function refreshLayout() {
  nextTick(() => {
    layoutVersion.value += 1
  })
}

function resolveElement(value: HTMLElement | { $el?: HTMLElement } | null) {
  if (value instanceof HTMLElement) {
    return value
  }

  if (value?.$el instanceof HTMLElement) {
    return value.$el
  }

  return null
}

function getFilingClipStyle() {
  layoutVersion.value

  if (!props.activeFifth) {
    return {}
  }

  const pageRect = resolveElement(fourthPageRef.value)?.getBoundingClientRect()
  const bodyRect = folderBodyRef.value?.getBoundingClientRect()
  const clipRect = folderGridRef.value?.getBoundingClientRect() ?? bodyRect

  if (!pageRect || !clipRect) {
    return {}
  }

  return {
    clipPath: `inset(${Math.max(0, clipRect.top - pageRect.top)}px ${Math.max(0, pageRect.right - clipRect.right)}px ${Math.max(0, pageRect.bottom - clipRect.bottom)}px ${Math.max(0, clipRect.left - pageRect.left)}px round 18px)`
  }
}

function getProfileCardSize(index: number) {
  const width = props.viewportWidth

  if (width <= 560) {
    return { width: 176, height: 286 }
  }

  if (width <= 900) {
    return {
      width: index === 1 ? 235 : 210,
      height: index === 1 ? 360 : 330
    }
  }

  return {
    width: index === 1 ? Math.min(360, Math.max(250, width * 0.2)) : Math.min(320, Math.max(220, width * 0.18)),
    height: index === 1 ? Math.min(500, Math.max(360, width * 0.31)) : Math.min(455, Math.max(330, width * 0.28))
  }
}

function getProfileTarget(index: number) {
  const pageTop = 94
  const layoutWidth = Math.min(props.viewportWidth, 1400)
  const layoutLeft = (props.viewportWidth - layoutWidth) / 2
  const stageWidth = props.viewportWidth
  const stageHeight = props.viewportHeight - pageTop
  const originX = stageWidth / 2
  const originY = pageTop + stageHeight * 0.46
  const marginX = props.viewportWidth <= 560 ? 12 : props.viewportWidth <= 900 ? 18 : 36
  const marginY = props.viewportWidth <= 560 ? 18 : 30
  const cardSize = getProfileCardSize(index)
  const maxCardHeight = Math.max(...profileCards.map((_, cardIndex) => getProfileCardSize(cardIndex).height))
  const startX = layoutLeft + marginX
  const endX = layoutLeft + layoutWidth - marginX - cardSize.width
  const startY = pageTop + marginY
  const endY = pageTop + stageHeight - marginY - maxCardHeight

  return {
    x: Math.round(startX + ((endX - startX) / (profileCards.length - 1)) * index - originX),
    y: Math.round(startY + ((endY - startY) / (profileCards.length - 1)) * index - originY)
  }
}

function getFolderTarget(index: number) {
  layoutVersion.value
  const folderIndex = profileCards.slice(0, index).filter(card => !card.featured).length
  const column = folderIndex % 3
  const row = Math.floor(folderIndex / 3)
  const stageRect = profileStageRef.value?.getBoundingClientRect()
  const bodyRect = folderBodyRef.value?.getBoundingClientRect()
  const slotRect = folderSlotRefs.value[folderIndex]?.getBoundingClientRect()

  if (stageRect && slotRect) {
    return {
      x: Math.round(slotRect.left - stageRect.left),
      y: Math.round(slotRect.top - stageRect.top),
      scale: 1
    }
  }

  if (stageRect && bodyRect) {
    const overflowX = props.viewportWidth <= 560 ? 18 : props.viewportWidth <= 900 ? 26 : 36
    const cardSize = getProfileCardSize(index)
    const tileWidth = cardSize.width
    const tileHeight = cardSize.height
    const gridWidth = bodyRect.width + overflowX
    const columnGap = Math.max(18, (gridWidth - tileWidth * 3) / 2)
    const topGap = props.viewportWidth <= 560 ? 68 : props.viewportWidth <= 900 ? 82 : 104
    const rowGap = props.viewportWidth <= 560 ? 18 : props.viewportWidth <= 900 ? 24 : 28
    const xInBody = -overflowX / 2 + column * (tileWidth + columnGap)
    const yInBody = topGap + row * (tileHeight + rowGap)

    return {
      x: Math.round(bodyRect.left - stageRect.left + xInBody),
      y: Math.round(bodyRect.top - stageRect.top + yInBody),
      scale: 1
    }
  }

  const pageTop = 94
  const originX = props.viewportWidth / 2
  const originY = pageTop + (props.viewportHeight - pageTop) * 0.46
  const rightInset = props.viewportWidth <= 560 ? 16 : props.viewportWidth <= 900 ? 22 : Math.max(28, props.viewportWidth * 0.04)
  const folderLeft = props.viewportWidth <= 900 ? rightInset : props.viewportWidth * 0.52
  const folderWidth = props.viewportWidth - folderLeft - rightInset
  const folderTop = props.viewportWidth <= 560 ? 330 : props.viewportWidth <= 900 ? 430 : 142
  const cardSize = getProfileCardSize(index)
  const tileWidth = cardSize.width
  const tileHeight = cardSize.height
  const overflowX = props.viewportWidth <= 560 ? 18 : props.viewportWidth <= 900 ? 26 : 36
  const columnGap = Math.max(18, (folderWidth + overflowX - tileWidth * 3) / 2)

  return {
    x: Math.round(folderLeft - overflowX / 2 + column * (tileWidth + columnGap) - originX),
    y: Math.round(folderTop + 104 + row * (tileHeight + 28) - originY),
    scale: 1
  }
}

function getProfileCardAnimate(card: { r: number }, index: number) {
  const startY = -Math.max(560, props.viewportHeight * 0.72)
  const target = getProfileTarget(index)

  if (props.activeFifth) {
    if (profileCards[index].featured) {
      return {
        x: target.x,
        y: target.y,
        rotate: 0,
        scale: 0.72,
        opacity: 0
      }
    }

    const folderTarget = getFolderTarget(index)

    return {
      x: folderTarget.x,
      y: folderTarget.y,
      rotate: 0,
      scale: folderTarget.scale,
      opacity: 1
    }
  }

  if (!props.activeFourth) {
    return {
      x: 0,
      y: startY,
      rotate: -12 + index * 4,
      scale: 0.92,
      opacity: 0
    }
  }

  return {
    x: [0, 0, target.x],
    y: [startY, -160, target.y],
    rotate: [-12 + index * 4, -8 + index * 2, card.r],
    scale: [0.92, 0.98, 1],
    opacity: [0, 1, 1]
  }
}

watch(
  () => [props.activeFourth, props.activeFifth, props.viewportWidth, props.viewportHeight],
  refreshLayout
)
</script>

<template>
  <motion.section
    ref="fourthPageRef"
    class="fourth-page"
    :class="{ 'is-filing': activeFifth }"
    :style="getFilingClipStyle()"
    :initial="{ opacity: 0 }"
    :animate="activeFourth || activeFifth ? { opacity: 1 } : { opacity: 0 }"
    :transition="{ duration: 0.35, ease: 'linear' }"
    aria-labelledby="fourth-title"
  >
    <h2 id="fourth-title" class="sr-only">近期 App 作品集</h2>
    <div ref="profileStageRef" class="profile-staircase" aria-label="近期 App 作品卡片">
      <motion.article
        v-for="(card, index) in profileCards"
        :key="card.name"
        class="profile-card"
        :class="{ featured: card.featured, 'text-only': card.textOnly, compact: activeFifth && !card.featured, 'is-hidden-now': activeFifth && card.featured }"
        :style="{
          zIndex: card.featured ? 20 : index < 2 ? index + 2 : index + 1,
          '--tone': card.tone,
          '--accent': card.accent
        }"
        :initial="{ x: 0, y: -Math.max(560, viewportHeight * 0.72), rotate: -12 + index * 4, scale: 0.92, opacity: 0 }"
        :animate="getProfileCardAnimate(card, index)"
        :transition="{ duration: 1.55, delay: index * 0.055, times: [0, 0.42, 1], ease: [0.16, 1, 0.3, 1] }"
      >
        <div class="profile-card-surface">
          <div v-if="!card.textOnly" class="profile-image">
            <span></span>
          </div>
          <div class="profile-body">
            <h3>{{ card.name }}</h3>
            <p>{{ card.role }}</p>
            <div class="profile-meta">
              <span>312</span>
              <span>48</span>
              <button type="button">Follow +</button>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  </motion.section>

  <motion.section
    class="fifth-page"
    :class="{ 'is-active': activeFifth }"
    :initial="{ opacity: 0 }"
    :animate="activeFifth ? { opacity: 1 } : { opacity: 0 }"
    :transition="{ duration: 0.38, ease: 'linear' }"
    aria-labelledby="fifth-title"
  >
    <div class="app-copy">
      <motion.p
        :initial="{ opacity: 0 }"
        :animate="activeFifth ? { opacity: 1 } : { opacity: 0 }"
        :transition="{ duration: 0.55, delay: activeFifth ? 0.1 : 0, ease: 'linear' }"
      >
        APP PORTFOLIO
      </motion.p>
      <motion.h2
        id="fifth-title"
        :initial="{ opacity: 0 }"
        :animate="activeFifth ? { opacity: 1 } : { opacity: 0 }"
        :transition="{ duration: 0.7, delay: activeFifth ? 0.18 : 0, ease: 'linear' }"
      >
        近期 App<br />作品集。
      </motion.h2>
      <motion.small
        :initial="{ opacity: 0 }"
        :animate="activeFifth ? { opacity: 1 } : { opacity: 0 }"
        :transition="{ duration: 0.7, delay: activeFifth ? 0.3 : 0, ease: 'linear' }"
      >
        收录移动端界面、组件系统、动效原型和视觉探索，把零散想法整理成可以继续迭代的作品文件夹。
      </motion.small>

      <div class="icon-cloud" aria-hidden="true">
        <motion.span
          v-for="(icon, index) in iconDrops"
          :key="icon.type"
          class="drop-icon"
          :class="`icon-${icon.type}`"
          :initial="{ opacity: 0, x: icon.startX, y: -360, rotate: -42 + index * 11, scale: 0.92 }"
          :animate="activeFifth
            ? {
              opacity: 1,
              x: [icon.startX, icon.bounceX, icon.x],
              y: [-360, icon.y + 26, icon.y + icon.bounceY, icon.y],
              rotate: [-42 + index * 11, icon.r * 1.7, icon.r],
              scale: [0.92, 1, 0.96, 1]
            }
            : { opacity: 0, x: icon.startX, y: -360, rotate: -42 + index * 11, scale: 0.92 }"
          :transition="{ duration: 1.15, delay: activeFifth ? 0.32 + index * 0.075 : 0, times: [0, 0.62, 0.82, 1], ease: [0.2, 0.9, 0.22, 1] }"
        ></motion.span>
      </div>
    </div>

    <motion.div
      class="folder-panel"
      :initial="{ opacity: 0, scale: 0.98 }"
      :animate="activeFifth ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }"
      :transition="{ duration: 0.82, delay: activeFifth ? 0.16 : 0, ease: [0.16, 1, 0.3, 1] }"
    >
      <div class="folder-top">
        <span>Business</span>
        <button type="button">+ Create</button>
      </div>
      <div ref="folderBodyRef" class="folder-body">
        <h3>Personal</h3>
        <div ref="folderGridRef" class="folder-grid" aria-hidden="true">
          <div class="folder-grid-track">
            <span
              v-for="(card, index) in folderCards"
              :key="card.name"
              :ref="element => setFolderSlotRef(element, index)"
              class="folder-slot"
            ></span>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.section>
</template>

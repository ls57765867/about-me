<script setup lang="ts">
import { computed } from 'vue'
import type { Tone } from '../../data/site'

const props = withDefaults(
  defineProps<{
    icon?: string
    index?: string
    eyebrow?: string
    title: string
    description?: string
    tone?: Tone
    compact?: boolean
    center?: boolean
  }>(),
  {
    icon: '',
    index: '',
    eyebrow: '',
    description: '',
    tone: 'blue',
    compact: false,
    center: false
  }
)

const toneClasses: Record<Tone, string> = {
  blue: 'from-[#2b7fff]/20 to-[#ad46ff]/20 text-[#8ec5ff] border-[#2b7fff]/20',
  purple: 'from-[#9810fa]/20 to-[#2b7fff]/15 text-[#c4b5fd] border-[#ad46ff]/20',
  cyan: 'from-[#00b8db]/20 to-[#2b7fff]/15 text-[#53eafd] border-[#00b8db]/20',
  green: 'from-[#00a63e]/20 to-[#2b7fff]/15 text-[#5ee9b5] border-[#00a63e]/20',
  red: 'from-[#fb2c36]/20 to-[#9810fa]/15 text-[#ffa2a2] border-[#fb2c36]/20',
  gold: 'from-[#ffd230]/20 to-[#fb923c]/15 text-[#ffd230] border-[#ffd230]/20'
}

const cardClasses = computed(() => [
  'glass-panel group relative overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-[#2b7fff]/30 hover:bg-white/[0.045]',
  props.compact ? 'p-6' : 'p-6 md:p-8',
  props.center ? 'text-center' : ''
])
</script>

<template>
  <article :class="cardClasses">
    <div
      class="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full opacity-80 blur-3xl transition duration-300 group-hover:opacity-100"
      :class="tone === 'purple' ? 'bg-[#9810fa]/20' : tone === 'red' ? 'bg-[#fb2c36]/16' : tone === 'green' ? 'bg-[#00a63e]/16' : 'bg-[#2b7fff]/16'"
    />

    <div class="relative z-10 flex items-start justify-between gap-5" :class="center ? 'flex-col items-center' : ''">
      <div
        class="flex size-12 shrink-0 items-center justify-center rounded-[14px] border bg-gradient-to-br text-sm font-bold"
        :class="toneClasses[tone]"
      >
        {{ icon || index }}
      </div>

      <span v-if="index && !center" class="font-mono text-xs text-white/20">{{ index }}</span>
      <span v-if="eyebrow" class="ml-auto text-xs font-medium text-[#a3b3ff]">{{ eyebrow }}</span>
    </div>

    <div class="relative z-10" :class="compact ? 'mt-5' : 'mt-6'">
      <h3 class="text-xl font-semibold leading-7 text-white" :class="center ? 'text-center' : ''">
        {{ title }}
      </h3>
      <p v-if="description" class="mt-3 text-base leading-[26px] text-[#90a1b9]">
        {{ description }}
      </p>
    </div>

    <div class="relative z-10 mt-5 h-px w-full bg-gradient-to-r from-[#2b7fff]/20 via-[#ad46ff]/10 to-transparent" />
  </article>
</template>

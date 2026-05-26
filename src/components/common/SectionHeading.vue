<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label?: string
    title: string
    highlight?: string
    suffix?: string
    subtitle?: string
    align?: 'left' | 'center'
  }>(),
  {
    label: '',
    highlight: '',
    suffix: '',
    subtitle: '',
    align: 'center'
  }
)

const wrapperClasses = computed(() => [
  'relative z-10',
  props.align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'
])
</script>

<template>
  <div :class="wrapperClasses">
    <div
      v-if="label"
      class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2b7fff]/30 bg-[#2b7fff]/10 px-3 py-1.5 text-sm font-medium text-[#51a2ff] shadow-[0_0_18px_rgba(96,165,250,0.12)]"
    >
      <span class="size-1.5 rounded-full bg-[#51a2ff] shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
      {{ label }}
    </div>

    <h2 class="text-3xl font-bold leading-tight text-white md:text-4xl">
      <span>{{ title }}</span>
      <span v-if="highlight" class="gradient-text">{{ highlight }}</span>
      <span v-if="suffix">{{ suffix }}</span>
    </h2>

    <p v-if="subtitle" class="mt-4 text-base leading-7 text-[#90a1b9] md:text-lg">
      {{ subtitle }}
    </p>
  </div>
</template>

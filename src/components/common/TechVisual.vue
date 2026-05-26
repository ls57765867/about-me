<script setup lang="ts">
import type { ChipItem, Tone } from '../../data/site'

withDefaults(
  defineProps<{
    chips?: ChipItem[]
    centerLabel?: string
    compact?: boolean
  }>(),
  {
    chips: () => [],
    centerLabel: 'AI',
    compact: false
  }
)

const toneClasses: Record<Tone, string> = {
  blue: 'border-[#2b7fff]/20 bg-[#0b1121]/90 text-[#8ec5ff]',
  purple: 'border-[#ad46ff]/20 bg-[#0b1121]/90 text-[#dab2ff]',
  cyan: 'border-[#00b8db]/20 bg-[#0b1121]/90 text-[#53eafd]',
  green: 'border-[#00a63e]/20 bg-[#0b1121]/90 text-[#5ee9b5]',
  red: 'border-[#fb2c36]/20 bg-[#0b1121]/90 text-[#ffa2a2]',
  gold: 'border-[#ffd230]/20 bg-[#0b1121]/90 text-[#ffd230]'
}

function chipPosition(index: number) {
  const positions = [
    'left-0 top-8',
    'right-0 top-14',
    'left-4 bottom-8',
    'right-0 bottom-6'
  ]

  return positions[index] || 'left-1/2 top-1/2'
}
</script>

<template>
  <div class="relative mx-auto aspect-square w-full max-w-[584px]" :class="compact ? 'max-w-[448px]' : ''">
    <div class="absolute inset-[6%] rounded-full border border-[#2b7fff]/10" />
    <div class="absolute inset-[16%] rounded-full border border-[#ad46ff]/10" />
    <div class="absolute inset-[28%] rounded-full border border-white/10 bg-gradient-to-br from-[#155dfc]/30 to-[#9810fa]/30 shadow-[0_0_60px_rgba(59,130,246,0.25)]" />
    <div class="absolute inset-[37%] rounded-full bg-gradient-to-br from-[#2b7fff]/55 to-[#9810fa]/55 blur-xl" />

    <div class="absolute inset-0 surface-grid rounded-full opacity-25 [mask-image:radial-gradient(circle,black_42%,transparent_70%)]" />

    <div class="absolute left-1/2 top-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#155dfc]/40 to-[#9810fa]/40 text-3xl font-bold text-white shadow-[0_0_50px_rgba(59,130,246,0.35)] md:size-56 md:text-5xl">
      {{ centerLabel }}
    </div>

    <div
      v-for="(chip, index) in chips"
      :key="`${chip.title}-${index}`"
      class="absolute hidden min-w-[132px] rounded-[14px] border px-4 py-3 shadow-[0_25px_50px_rgba(0,0,0,0.25)] backdrop-blur md:block"
      :class="[chipPosition(index), toneClasses[chip.tone || 'blue']]"
    >
      <p class="text-xs text-[#e2e8f0]">{{ chip.title }}</p>
      <p class="mt-1 text-xs font-medium">{{ chip.value }}</p>
    </div>
  </div>
</template>

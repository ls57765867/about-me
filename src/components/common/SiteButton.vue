<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'md' | 'lg'
    arrow?: boolean
    type?: 'button' | 'submit'
    full?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'lg',
    type: 'button',
    arrow: false,
    full: false
  }
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => [
  'focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300',
  props.size === 'lg' ? 'h-[58px] px-8 text-base' : 'h-11 px-5 text-sm',
  props.full ? 'w-full' : '',
  props.variant === 'primary'
    ? 'bg-gradient-to-r from-[#2b7fff] to-[#9810fa] text-white shadow-[0_0_28px_rgba(59,130,246,0.38)] hover:shadow-[0_0_36px_rgba(124,134,255,0.48)]'
    : '',
  props.variant === 'secondary'
    ? 'border border-white/10 bg-white/5 text-white hover:border-[#51a2ff]/50 hover:bg-white/10'
    : '',
  props.variant === 'ghost'
    ? 'text-[#cad5e2] hover:text-white'
    : ''
])
</script>

<template>
  <button :type="type" :class="buttonClasses" @click="emit('click', $event)">
    <span><slot /></span>
    <svg
      v-if="arrow"
      aria-hidden="true"
      class="size-4"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<script setup lang="ts">
import GlowCard from '../common/GlowCard.vue'
import SectionHeading from '../common/SectionHeading.vue'
import { aiCapabilities } from '../../data/site'
</script>

<template>
  <section class="section-band py-24 md:py-28">
    <div class="absolute inset-0 surface-grid opacity-60" />
    <div class="section-container relative z-10">
      <SectionHeading
        label="AI Capabilities"
        title="多维度"
        highlight="AI能力"
        subtitle="全面覆盖智慧养老应用场景的智能服务矩阵"
      />

      <div class="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <GlowCard
          v-for="item in aiCapabilities"
          :key="item.id"
          :icon="item.icon"
          :index="item.index"
          :title="item.title"
          :description="item.description"
          :tone="item.tone"
        />
      </div>
    </div>
  </section>
</template>

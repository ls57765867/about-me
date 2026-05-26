<script setup lang="ts">
import GlowCard from '../common/GlowCard.vue'
import SectionHeading from '../common/SectionHeading.vue'
import { coreSolutions } from '../../data/site'
</script>

<template>
  <section id="solutions" class="section-band bg-[#050b14] py-24 md:py-28">
    <div class="absolute left-1/2 top-0 h-[300px] w-[800px] -translate-x-1/2 rounded-full bg-[#155dfc]/10 blur-[140px]" />
    <div class="section-container relative z-10">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          align="left"
          label="Core Solutions"
          title="核心"
          highlight="解决方案"
          subtitle="面向不同养老服务主体，提供场景化智慧养老解决方案"
        />
      </div>

      <div class="mt-16 grid gap-6 lg:grid-cols-2">
        <GlowCard
          v-for="item in coreSolutions"
          :key="item.id"
          :icon="item.icon"
          :eyebrow="item.eyebrow"
          :title="item.title"
          :description="item.description"
          :tone="item.tone"
        />
      </div>
    </div>
  </section>
</template>

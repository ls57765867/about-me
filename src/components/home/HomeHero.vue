<script setup lang="ts">
import { useRouter } from 'vue-router'
import SiteButton from '../common/SiteButton.vue'
import TechVisual from '../common/TechVisual.vue'
import { heroChips, heroStats } from '../../data/site'

const router = useRouter()
</script>

<template>
  <section class="relative min-h-[920px] overflow-hidden bg-[#030712] pt-32 md:min-h-[1033px] md:pt-[104px]">
    <div class="absolute inset-0 surface-grid opacity-50" />
    <div class="absolute left-1/2 top-48 size-[520px] -translate-x-1/2 rounded-full bg-[#155dfc]/20 blur-[130px]" />
    <div class="absolute right-[10%] top-60 size-[520px] rounded-full bg-[#9810fa]/16 blur-[130px]" />
    <div class="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#030712]" />

    <div class="section-container relative z-10">
      <div class="grid min-h-[690px] items-center gap-14 lg:grid-cols-[1fr_584px]">
        <div class="max-w-2xl">
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2b7fff]/30 bg-[#2b7fff]/10 px-3 py-1.5 text-sm font-medium text-[#51a2ff]">
            <span class="size-2 rounded-full bg-[#51a2ff]" />
            AI赋能·智慧养老·开启养老新时代
          </div>

          <h1 class="text-4xl font-bold leading-[1.12] text-white sm:text-5xl md:text-7xl">
            <span class="block">用科技赋能</span>
            <span class="gradient-text block">开启AI养老新纪元</span>
          </h1>

          <p class="mt-6 max-w-xl text-lg leading-9 text-[#90a1b9] md:text-xl">
            安芯智云专注智慧养老场景，为政府、养老机构、社区与家庭提供全方位 AI 解决方案。通过智能监测、健康预警、行为分析与数字化管理，提升养老服务效率与质量。
          </p>

          <div class="mt-10 flex flex-col gap-4 sm:flex-row">
            <SiteButton arrow @click="router.push({ path: '/', hash: '#contact' })">立即体验</SiteButton>
            <SiteButton variant="secondary" @click="router.push({ path: '/', hash: '#solutions' })">查看方案</SiteButton>
          </div>
        </div>

        <TechVisual :chips="heroChips" center-label="AI" />
      </div>

      <div class="grid gap-6 border-t border-white/10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="stat in heroStats" :key="stat.label" class="border-t border-white/10 pt-4">
          <div class="h-px w-12 bg-gradient-to-r from-[#51a2ff] to-transparent" />
          <p class="gradient-text mt-4 text-4xl font-bold leading-10">{{ stat.value }}</p>
          <p class="mt-2 text-sm text-[#90a1b9]">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

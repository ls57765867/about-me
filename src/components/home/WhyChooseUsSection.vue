<script setup lang="ts">
import SectionHeading from '../common/SectionHeading.vue'
import { platformCoverage, whyFeatures, whyStats } from '../../data/site'
</script>

<template>
  <section class="section-band bg-[#050b14] py-24 md:py-28">
    <div class="section-container relative z-10">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            label="Why Us"
            title="为什么选择"
            highlight="安芯智云"
            subtitle="技术实力与服务场景的深度结合"
          />

          <div class="mt-10 grid gap-4 sm:grid-cols-2">
            <div v-for="feature in whyFeatures" :key="feature" class="flex items-center gap-3 text-sm text-[#cad5e2]">
              <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#2b7fff]/10 text-[#51a2ff]">
                <svg class="size-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m3 8 3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              {{ feature }}
            </div>
          </div>
        </div>

        <div class="blue-glass-panel relative overflow-hidden rounded-3xl p-6 md:p-8">
          <div class="absolute -right-16 -top-16 size-48 rounded-full bg-[#2b7fff]/15 blur-3xl" />
          <div class="relative z-10">
            <div class="mb-6 flex items-center justify-between">
              <div>
                <p class="text-xs text-[#51a2ff]">实时运行</p>
                <h3 class="mt-2 text-xl font-semibold text-white">安全 · 高效 · 温暖</h3>
              </div>
              <span class="rounded-full border border-[#2b7fff]/30 bg-[#2b7fff]/10 px-3 py-1 text-xs text-[#51a2ff]">
                ACTIVE
              </span>
            </div>

            <p class="text-sm leading-6 text-[#90a1b9]">
              构建以老人为中心，以AI为内核的现代智慧养老服务新生态，全方位守护长者健康与安全。
            </p>

            <div class="mt-6 grid gap-4 sm:grid-cols-3">
              <div v-for="stat in whyStats" :key="stat.label" class="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p class="gradient-text text-2xl font-bold">{{ stat.value }}</p>
                <p class="mt-1 text-xs text-[#90a1b9]">{{ stat.label }}</p>
              </div>
            </div>

            <div class="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div class="mb-5 flex items-center justify-between">
                <p class="text-sm text-[#cad5e2]">多端协同覆盖</p>
                <p class="text-xs text-[#90a1b9]">4 端联动</p>
              </div>
              <div class="space-y-4">
                <div v-for="item in platformCoverage" :key="item.label" class="grid grid-cols-[72px_1fr_40px] items-center gap-3 text-xs">
                  <span class="text-[#90a1b9]">{{ item.label }}</span>
                  <span class="h-1.5 rounded-full bg-white/10">
                    <span class="block h-full rounded-full bg-gradient-to-r from-[#51a2ff] to-[#ad46ff]" :style="{ width: `${item.value}%` }" />
                  </span>
                  <span class="text-right text-[#cad5e2]">{{ item.value }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

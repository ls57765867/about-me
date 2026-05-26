<script setup lang="ts">
import SectionHeading from '../common/SectionHeading.vue'
</script>

<template>
  <section class="section-band py-24 md:py-28">
    <div class="absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#155dfc]/10 blur-[140px]" />
    <div class="section-container relative z-10">
      <SectionHeading label="About Us" title="关于" highlight="安芯智云" />

      <div class="glass-panel mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl p-8 md:p-14">
        <div class="absolute inset-x-1/3 top-0 h-40 rounded-full bg-[#2b7fff]/10 blur-3xl" />
        <p class="relative text-center text-lg leading-10 text-[#cad5e2]">
          安芯智云专注于智慧养老领域的数字化建设，致力于以 AI、大数据、物联网等技术重构养老服务模式。我们坚持以技术赋能服务，以数据驱动决策，为政府、机构、社区与家庭构建更高效、更安全、更温暖的智慧养老服务体系。
        </p>
      </div>
    </div>
  </section>
</template>

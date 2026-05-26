<script setup lang="ts">
import SiteButton from '../common/SiteButton.vue'
import SectionHeading from '../common/SectionHeading.vue'
</script>

<template>
  <section id="contact" class="relative overflow-hidden bg-[#030712] py-24 md:py-28">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(152,16,250,0.26),transparent_30rem)]" />
    <div class="section-container relative z-10 text-center">
      <SectionHeading
        label="Get in Touch"
        title="一起构建更安心的"
        highlight="智慧养老服务网络"
        subtitle="让AI真正服务养老，让科技提升服务温度与效率"
      />

      <div class="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
        <SiteButton arrow>联系我们</SiteButton>
        <SiteButton variant="secondary">申请演示</SiteButton>
      </div>
    </div>
  </section>
</template>

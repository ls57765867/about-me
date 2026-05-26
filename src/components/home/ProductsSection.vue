<script setup lang="ts">
import GlowCard from '../common/GlowCard.vue'
import SectionHeading from '../common/SectionHeading.vue'
import { products } from '../../data/site'
</script>

<template>
  <section id="products" class="section-band py-24 md:py-28">
    <div class="absolute left-1/2 top-1/3 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#9810fa]/10 blur-[160px]" />
    <div class="section-container relative z-10">
      <SectionHeading
        label="Product Suite"
        title="产品"
        highlight="中心"
        subtitle="全场景智慧养老产品矩阵"
      />

      <div class="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
        <GlowCard
          v-for="item in products"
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

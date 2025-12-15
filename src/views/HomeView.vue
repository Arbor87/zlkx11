<template>
  <div class="w-full min-h-[100vh] flex flex-col justify-center">
    <div class="slogan-area self-center">
      <slogan-area></slogan-area>
    </div>
    <div class="count-area self-center">
      <count-area></count-area>
    </div>
    <div class="timer-area self-center mt-10">
      <timer></timer>
    </div>
  </div>
</template>

<script setup lang="ts">
import SloganArea from "@/components/SloganArea.vue";
import CountArea from "@/components/CountArea.vue";
import Timer from "@/components/Timer.vue";
</script>

<style scoped></style>

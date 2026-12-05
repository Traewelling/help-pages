<script setup lang="ts">
import { ref } from "vue";

defineProps<{ front: string; back: string; alt?: string }>();

const flipped = ref(false);
</script>

<template>
  <button type="button" class="postcard" :class="{ flipped }" @click="flipped = !flipped">
    <span class="inner">
      <img class="front" :src="front" :alt="alt" loading="lazy" />
      <img class="back" :src="back" alt="" loading="lazy" />
    </span>
  </button>
</template>

<style scoped>
.postcard {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  perspective: 1200px;
  cursor: pointer;
}

.inner {
  position: relative;
  display: block;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

img {
  display: block;
  width: 100%;
  height: auto;
  margin: 0;
  border-radius: 6px;
  box-shadow: var(--vp-shadow-2);
  backface-visibility: hidden;
}

.back {
  position: absolute;
  inset: 0;
  height: 100%;
  object-fit: cover;
  transform: rotateY(180deg);
}

@media (hover: hover) {
  .postcard:hover .inner,
  .postcard:focus-visible .inner {
    transform: rotateY(180deg);
  }
}

@media (hover: none) {
  .postcard.flipped .inner {
    transform: rotateY(180deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .inner {
    transition: none;
  }
}
</style>

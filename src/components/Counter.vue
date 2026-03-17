<template>
  <div>
    <p>Count: {{ count }}</p>
    <button @click="increment">+1</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { formatNumber } from '../utils/shared';

const count = ref(0);

function increment() {
  count.value++;
  console.log(formatNumber(count.value));
}
</script>

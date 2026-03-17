<template>
  <div>
    <p>Sum 1–{{ max }}: {{ total }}</p>
    <button @click="max++">Add</button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { range, sum } from '../utils/shared';

const max = ref(5);
const total = computed(() => sum(range(1, max.value)));
</script>

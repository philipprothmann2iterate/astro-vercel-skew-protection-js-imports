<template>
  <div>
    <p>Status: {{ status }}</p>
    <button @click="toggle">Toggle</button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { getStatus } from '../utils/shared';

const active = ref(true);
const status = computed(() => getStatus(active.value));

function toggle() {
  active.value = !active.value;
}
</script>

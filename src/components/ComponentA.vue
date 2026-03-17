<template>
  <div>
    <p>{{ greeting }}</p>
    <input v-model="name" placeholder="Your name" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { getGreeting } from '../utils/shared';

const name = ref('World');
const greeting = computed(() => getGreeting(name.value));
</script>

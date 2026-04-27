<template>
  <div class="mx-auto p-8">
    <h1>Count: {{ count }}</h1>
    <button @click="increase" class="bg-green-800 p-4 items-center text-white font-medium ">Increase +</button>

  </div>
  </template>
<script setup>
import { ref } from 'vue'

// Create a reactive variable
const count = ref(0)

// Create a function to increase it
function increase() {
  count.value = count.value + 1
}
</script>
<style scoped></style>
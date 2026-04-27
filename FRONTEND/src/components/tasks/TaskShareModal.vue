<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../../stores/tasks'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close'])

const taskStore = useTaskStore()
const username = ref('')
const message = ref('')
const isError = ref(false)

const handleShare = async () => {
  try {
    await taskStore.shareTask(props.task.id, username.value)
    message.value = `Task shared with ${username.value}!`
    isError.value = false
    username.value = ''
    setTimeout(() => emit('close'), 1500)
  } catch (e) {
    message.value = e.message
    isError.value = true
  }
}
</script>

<template>
<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
    <div class="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity" @click="$emit('close')"></div>

    <div class="relative w-full max-w-sm transform rounded-lg border bg-card p-6 shadow-lg transition-all">
      <div class="flex flex-col space-y-1.5 text-center sm:text-left">
        <h3 class="text-lg font-semibold leading-none tracking-tight">Share Task</h3>
        <p class="text-sm text-muted-foreground">Share "{{ task.title }}" with another user.</p>
      </div>

      <div class="my-6">
        <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block">Username</label>
        <input 
          v-model="username" 
          type="text" 
          class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="e.g., student"
          autofocus
        >
        <p v-if="message" class="mt-2 text-sm font-medium" :class="isError ? 'text-destructive' : 'text-primary'">
          {{ message }}
        </p>
      </div>

      <div class="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
        <button 
          @click="$emit('close')"
          type="button" 
          class="mt-2 sm:mt-0 btn btn-outline"
        >
          Cancel
        </button>
        <button 
          @click="handleShare"
          type="button" 
          class="btn btn-primary"
        >
          Share
        </button>
      </div>
    </div>
  </div>
</template>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete', 'status-change'])

const priorityColor = computed(() => {
  switch (props.task.priority) {
    case 'HIGH': return 'text-red-600 bg-red-50 border-red-200'
    case 'MEDIUM': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    default: return 'text-green-600 bg-green-50 border-green-200'
  }
})

const isOverdue = computed(() => {
  return new Date(props.task.dueDate) < new Date() && props.task.status !== 'DONE'
})
</script>

<template>
  <article 
    class="card p-5 hover:shadow-md transition-all group relative"
    :class="{'border-destructive/50': isOverdue}"
    :aria-labelledby="'task-title-' + task.id"
  >
    <div class="flex items-start justify-between mb-3">
      <span 
        class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold"
        :class="{
          'border-transparent bg-destructive/10 text-destructive': task.priority === 'HIGH',
          'border-transparent bg-amber-500/10 text-amber-600': task.priority === 'MEDIUM',
          'border-transparent bg-secondary text-secondary-foreground': task.priority === 'LOW'
        }"
      >
        {{ task.priority }}
      </span>
      <div class="flex gap-2">
        <button 
          @click="$emit('delete', task.id)"
          class="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1 rounded-md hover:bg-muted"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>

    <h3 :id="'task-title-' + task.id" class="text-lg font-semibold tracking-tight text-foreground mb-1">
      {{ task.title }}
    </h3>
    <p class="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{{ task.description }}</p>

    <div class="flex items-center justify-between text-xs mt-auto">
      <div class="flex items-center gap-2" :class="isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'">
        <svg v-if="isOverdue" class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>{{ isOverdue ? 'Overdue ' + task.dueDate : 'Due ' + task.dueDate }}</span>
      </div>
      
      <select 
        :value="task.status"
        @change="$emit('status-change', task, $event.target.value)"
        class="h-7 w-28 rounded-md border border-input bg-background px-2 py-1 text-xs font-medium shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        aria-label="Change task status"
      >
        <option value="TODO">To Do</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>
    </div>
  </article>
</template>
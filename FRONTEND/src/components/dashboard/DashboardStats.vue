<script setup>
import { useTaskStore } from '../../stores/tasks'

const taskStore = useTaskStore()
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="card p-4 flex flex-col justify-between bg-card hover:bg-accent/50 transition-colors">
      <span class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Today's Tasks</span>
      <div class="flex items-end justify-between mt-2">
        <span class="text-3xl font-bold tracking-tight">{{ taskStore.stats.todaysTasksCount }}</span>
        <span class="text-xs text-muted-foreground mb-1">Due Today</span>
      </div>
    </div>

    <div class="card p-4 flex flex-col justify-between bg-card hover:bg-accent/50 transition-colors">
      <span class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Upcoming</span>
      <div class="flex items-end justify-between mt-2">
        <span class="text-3xl font-bold tracking-tight">{{ taskStore.stats.upcomingCount }}</span>
        <span class="text-xs text-muted-foreground mb-1">Scheduled</span>
      </div>
    </div>

    <div class="card p-4 flex flex-col justify-between bg-card hover:bg-accent/50 transition-colors">
      <span class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Overdue</span>
      <div class="flex items-end justify-between mt-2">
        <span class="text-3xl font-bold tracking-tight text-destructive">{{ taskStore.stats.overdueCount }}</span>
        <span class="text-xs text-destructive/80 mb-1">Needs Attention</span>
      </div>
    </div>

    <div class="card p-4 flex flex-col justify-between bg-card hover:bg-accent/50 transition-colors">
      <span class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Completion</span>
      <div class="flex items-end justify-between mt-2">
        <span class="text-3xl font-bold tracking-tight">{{ taskStore.stats.completionRate }}%</span>
        <div class="w-16 h-1.5 bg-secondary rounded-full overflow-hidden mb-2">
          <div class="h-full bg-primary" :style="{ width: taskStore.stats.completionRate + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

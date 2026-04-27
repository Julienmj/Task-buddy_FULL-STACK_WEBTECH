<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import TaskCard from '../components/tasks/TaskCard.vue'
import TaskShareModal from '../components/tasks/TaskShareModal.vue'
import DashboardStats from '../components/dashboard/DashboardStats.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const taskStore = useTaskStore()

const isSidebarOpen = ref(false)
const showCreateModal = ref(false)
const taskToShare = ref(null)

// New Task Form Data
const newTask = ref({
  title: '',
  description: '',
  priority: 'MEDIUM',
  dueDate: '',
  category: 'Personal'
})

// Sync Filter with Route
const updateFilterFromRoute = () => {
  const filterParam = route.params.filter
  if (filterParam) {
    taskStore.filter = filterParam.replace('-', '_') // todo, in_progress, done
  } else {
    taskStore.filter = 'all'
    router.replace('/dashboard/all') // Default to all
  }
}

onMounted(() => {
  taskStore.fetchTasks()
  updateFilterFromRoute()
})

watch(() => route.params.filter, () => {
  updateFilterFromRoute()
})

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const handleCreateTask = async () => {
  await taskStore.addTask({ ...newTask.value })
  showCreateModal.value = false
  newTask.value = { title: '', description: '', priority: 'MEDIUM', dueDate: '', category: 'Personal' }
}

const handleStatusChange = async (task, newStatus) => {
  await taskStore.updateTask({ ...task, status: newStatus })
}

const openShareModal = (task) => {
  taskToShare.value = task
}
</script>

<template>
  <div class="min-h-screen bg-background flex flex-col md:flex-row">
    <!-- Sidebar -->
    <!-- Sidebar -->
    <aside 
      class="w-full md:w-64 border-r border-border bg-card flex-shrink-0 transition-all"
      :class="isSidebarOpen ? 'block' : 'hidden md:block'"
    >
      <div class="h-16 flex items-center px-6 border-b border-border">
        <span class="text-xl font-bold tracking-tight">Task-Buddy</span>
      </div>
      
      <nav class="p-4 space-y-1">
        <router-link 
          to="/dashboard" 
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
          active-class="bg-secondary text-secondary-foreground shadow-sm"
          :class="{ 'bg-secondary text-secondary-foreground shadow-sm': !taskStore.filter || taskStore.filter === 'all' }"
        >
          Dashboard
        </router-link>
        <router-link 
          to="/dashboard/todo"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
          active-class="bg-secondary text-secondary-foreground shadow-sm"
        >
          To Do
        </router-link>
        <router-link 
          to="/dashboard/in-progress"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
          active-class="bg-secondary text-secondary-foreground shadow-sm"
        >
          In Progress
        </router-link>
        <router-link 
          to="/dashboard/done"
          class="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
          active-class="bg-secondary text-secondary-foreground shadow-sm"
        >
          Completed
        </router-link>

        <div class="pt-4 mt-4 border-t border-border">
          <div class="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Account
          </div>
          <div class="px-3 py-2 text-sm flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs ring-2 ring-background">
              {{ authStore.user?.username.charAt(0).toUpperCase() }}
            </div>
            <span class="font-medium truncate">{{ authStore.user?.username }}</span>
          </div>
          <button 
            @click="handleLogout"
            class="w-full mt-2 btn btn-ghost justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            Log out
          </button>
        </div>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
      <!-- Top Mobile Header -->
      <div class="md:hidden flex items-center justify-between border-b border-border px-4 py-2 bg-card">
        <span class="font-bold">Task-Buddy</span>
        <button @click="isSidebarOpen = !isSidebarOpen" class="btn btn-ghost btn-sm">
          Menu
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-8 scroll-smooth">
        <DashboardStats v-if="taskStore.filter === 'all'" />
        
        <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 class="text-3xl font-bold tracking-tight capitalize">
              {{ taskStore.filter === 'all' ? 'Dashboard' : taskStore.filter.replace('_', ' ') + ' Tasks' }}
            </h1>
            <p class="text-muted-foreground mt-1">Here's a list of your tasks for this week.</p>
          </div>
          <button 
            @click="showCreateModal = true"
            class="btn btn-primary shadow-sm"
          >
            <span class="mr-2 text-lg leading-none">+</span> Create Task
          </button>
        </header>

        <!-- Task Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TaskCard 
            v-for="task in taskStore.filteredTasks" 
            :key="task.id" 
            :task="task" 
            @delete="taskStore.deleteTask"
            @status-change="handleStatusChange"
            @dblclick="openShareModal(task)"
          />
        </div>
        <p class="text-xs text-muted-foreground mt-8 text-center">Double-click a card to share.</p>

        <!-- Empty State -->
        <div v-if="taskStore.filteredTasks.length === 0" class="flex flex-col items-center justify-center py-20 border-2 border-dashed border-border rounded-xl">
          <div class="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold">No tasks found</h3>
          <p class="text-muted-foreground mb-4">You don't have any tasks in this view.</p>
          <button 
            @click="showCreateModal = true"
            class="btn btn-outline"
          >
            Create Task
          </button>
        </div>
      </div>
    </main>

    <!-- Create Task Modal -->
    <div 
      v-if="showCreateModal" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" 
      role="dialog" 
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div class="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity" aria-hidden="true" @click="showCreateModal = false"></div>

      <div class="relative w-full max-w-lg transform rounded-lg border bg-card p-6 shadow-lg transition-all">
        <div class="flex flex-col space-y-1.5 text-center sm:text-left">
          <h3 class="text-lg font-semibold leading-none tracking-tight" id="modal-title">Create New Task</h3>
          <p class="text-sm text-muted-foreground">Add a new task to your list.</p>
        </div>

        <div class="my-6 space-y-4">
          <div class="space-y-2">
            <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Title</label>
            <input 
              v-model="newTask.title" 
              type="text" 
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Task title"
              autofocus
            >
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Description</label>
            <textarea 
              v-model="newTask.description" 
              rows="3" 
              class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Task description"
            ></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Priority</label>
              <select 
                v-model="newTask.priority" 
                class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div class="space-y-2">
              <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Due Date</label>
              <input 
                v-model="newTask.dueDate" 
                type="date" 
                class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
            </div>
          </div>
        </div>

        <div class="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
          <button 
            @click="showCreateModal = false"
            type="button" 
            class="mt-2 sm:mt-0 btn btn-outline"
          >
            Cancel
          </button>
          <button 
            @click="handleCreateTask"
            type="button" 
            class="btn btn-primary"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>

    <!-- Share Task Modal -->
    <TaskShareModal 
      v-if="taskToShare"
      :task="taskToShare"
      @close="taskToShare = null"
    />
  </div>
</template>

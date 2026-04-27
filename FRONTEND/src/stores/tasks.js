import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const API = 'http://localhost:8081/api/tasks'

export const useTaskStore = defineStore('tasks', () => {
    const tasks = ref([])
    const filter = ref('all')

    const filteredTasks = computed(() => {
        if (!filter.value || filter.value === 'all') {
            return tasks.value
                .filter(t => t.status !== 'DONE')
                .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        }
        const normalizedFilter = filter.value.replace('-', '_')
        return tasks.value.filter(t => t.status.toLowerCase() === normalizedFilter.toLowerCase())
    })

    const stats = computed(() => {
        const today = new Date().toISOString().split('T')[0]
        const total = tasks.value.length
        const completed = tasks.value.filter(t => t.status === 'DONE').length
        const pending = total - completed
        const todaysTasks = tasks.value.filter(t => t.dueDate === today && t.status !== 'DONE')
        const upcoming = tasks.value.filter(t => t.dueDate > today && t.status !== 'DONE')
        const overdue = tasks.value.filter(t => t.dueDate < today && t.status !== 'DONE')
        return {
            total, completed, pending,
            todaysTasksCount: todaysTasks.length,
            upcomingCount: upcoming.length,
            overdueCount: overdue.length,
            completionRate: total === 0 ? 0 : Math.round((completed / total) * 100)
        }
    })

    async function fetchTasks() {
        const res = await fetch(API)
        tasks.value = await res.json()
    }

    async function addTask(task) {
        const res = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        })
        const created = await res.json()
        tasks.value.push(created)
    }

    async function updateTask(updatedTask) {
        const res = await fetch(`${API}/${updatedTask.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTask)
        })
        const saved = await res.json()
        const index = tasks.value.findIndex(t => t.id === saved.id)
        if (index !== -1) tasks.value[index] = saved
    }

    async function deleteTask(taskId) {
        await fetch(`${API}/${taskId}`, { method: 'DELETE' })
        tasks.value = tasks.value.filter(t => t.id !== taskId)
    }

    async function shareTask(taskId, targetUsername) {
        const res = await fetch(`${API}/${taskId}/share`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: targetUsername })
        })
        if (!res.ok) {
            const err = await res.json()
            throw new Error(err.message || 'User not found')
        }
    }

    return { tasks, filter, filteredTasks, stats, fetchTasks, addTask, updateTask, deleteTask, shareTask }
})

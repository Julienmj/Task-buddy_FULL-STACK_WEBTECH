import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const API = 'http://localhost:8081/api/auth'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(JSON.parse(localStorage.getItem('taskbuddy_current_user')) || null)
    const isAuthenticated = computed(() => !!user.value)

    async function login(email, password) {
        const res = await fetch(`${API}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })

        if (!res.ok) {
            const err = await res.json()
            throw new Error(err.message || 'Invalid credentials')
        }

        const data = await res.json()
        user.value = data
        localStorage.setItem('taskbuddy_current_user', JSON.stringify(data))
        return true
    }

    function logout() {
        user.value = null
        localStorage.removeItem('taskbuddy_current_user')
    }

    async function register(username, email, password) {
        const res = await fetch(`${API}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        })

        if (!res.ok) {
            const err = await res.json()
            throw new Error(err.message || 'Registration failed')
        }

        const data = await res.json()
        user.value = data
        localStorage.setItem('taskbuddy_current_user', JSON.stringify(data))
        return true
    }

    return { user, isAuthenticated, login, logout, register }
})

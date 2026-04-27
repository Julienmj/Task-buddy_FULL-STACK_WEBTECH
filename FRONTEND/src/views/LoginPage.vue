<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('student@taskbuddy.edu')
const password = ref('123')
const error = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  error.value = ''
  isLoading.value = true
  try {
    await auth.login(email.value, password.value)
    router.push('/dashboard')
  } catch (e) {
    error.value = e.message || 'Invalid credentials'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background px-4">
    <div class="max-w-md w-full space-y-8 p-10">
      <div class="text-center">
        <h2 class="text-3xl font-bold tracking-tight text-foreground">Sign in to your account</h2>
        <p class="mt-2 text-sm text-muted-foreground">
          Welcome back to Task-Buddy
        </p>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <div class="space-y-4">
          <div>
            <label for="email-address" class="block text-sm font-medium text-foreground mb-1">Email address</label>
            <input 
              id="email-address" 
              name="email" 
              type="email" 
              autocomplete="email" 
              required 
              v-model="email"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="name@example.com"
            >
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-foreground mb-1">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              autocomplete="current-password" 
              required 
              v-model="password"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="Password"
            >
          </div>
        </div>

        <div v-if="error" class="text-destructive text-sm font-medium p-3 bg-destructive/10 rounded-md border border-destructive/20" role="alert">
          {{ error }}
        </div>

        <div>
          <button 
            type="submit" 
            :disabled="isLoading"
            class="btn btn-primary w-full"
          >
            <span v-if="isLoading">Signing in...</span>
            <span v-else>Sign in</span>
          </button>
        </div>
        
        <div class="text-xs text-center text-muted-foreground mt-4">
          <p>Demo: student@taskbuddy.edu / 123</p>
        </div>

        <div class="text-sm text-center text-muted-foreground mt-2">
          Don't have an account? 
          <router-link to="/register" class="font-medium text-primary hover:underline">
            Sign up
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

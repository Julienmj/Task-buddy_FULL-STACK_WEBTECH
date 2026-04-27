<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const isLoading = ref(false)

const handleRegister = async () => {
  error.value = ''
  
  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match'
    return
  }

  isLoading.value = true
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500))

  try {
    if (auth.register(username.value, email.value, password.value)) {
      router.push('/dashboard')
    }
  } catch (e) {
    error.value = e.message || 'Registration failed'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background px-4">
    <div class="max-w-md w-full space-y-8 p-10">
      <div class="text-center">
        <h2 class="text-3xl font-bold tracking-tight text-foreground">Create an account</h2>
        <p class="mt-2 text-sm text-muted-foreground">
          Get started with Task-Buddy today
        </p>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
        <div class="space-y-4">
          <div>
            <label for="username" class="block text-sm font-medium text-foreground mb-1">Username</label>
            <input 
              id="username" 
              name="username" 
              type="text" 
              required 
              v-model="username"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="johndoe"
            >
          </div>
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
              autocomplete="new-password" 
              required 
              v-model="password"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="Password"
            >
          </div>
          <div>
            <label for="confirm-password" class="block text-sm font-medium text-foreground mb-1">Confirm Password</label>
            <input 
              id="confirm-password" 
              name="confirm-password" 
              type="password" 
              autocomplete="new-password" 
              required 
              v-model="confirmPassword"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
              placeholder="Confirm Password"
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
            <span v-if="isLoading">Creating account...</span>
            <span v-else>Sign up</span>
          </button>
        </div>
        
        <div class="text-sm text-center text-muted-foreground mt-4">
          Already have an account? 
          <router-link to="/login" class="font-medium text-primary hover:underline">
            Sign in
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

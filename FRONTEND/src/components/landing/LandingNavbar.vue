<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <nav class="w-full py-4 px-6 flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-border">
    <div class="flex items-center gap-2">
      <div class="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold text-sm">
        T
      </div>
      <span class="text-lg font-bold text-foreground">
        Task-Buddy
      </span>
    </div>

    <div class="flex items-center gap-6">
      <a href="#features" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">Features</a>
      <a href="#about" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">About</a>
      
      <button 
        @click="router.push('/login')"
        class="btn btn-primary btn-sm rounded-full"
      >
        Login
      </button>
    </div>
  </nav>
</template>

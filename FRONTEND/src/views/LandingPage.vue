<script setup>
import { useRouter } from 'vue-router'
import LandingNavbar from '../components/landing/LandingNavbar.vue'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen bg-background text-text selection:bg-primary/20">
    <LandingNavbar />

    <section class="relative px-6">
      <div class="max-w-3xl mx-auto text-center py-24">
        <div class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6">
          v1.0.0 Now Available
        </div>
        
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
          Manage tasks with 
          <span class="text-primary">clarity</span>
        </h1>
        
        <p class="text-xl text-muted-foreground mb-10 max-w-[600px] mx-auto">
          A simple, accessible, and open-source task manager for students and educators.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            @click="router.push('/login')"
            class="btn btn-primary h-11 px-8 text-base"
          >
            Get Started
          </button>
          <a 
            href="#about"
            class="btn btn-outline h-11 px-8 text-base"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-24 bg-surface border-t border-border">
      <div class="max-w-6xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4">Powerful Features</h2>
          <p class="text-text-muted max-w-2xl mx-auto">
            Everything you need to stay organized and productive.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors group">
            <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-3">Task Management</h3>
            <p class="text-text-muted">
              Create, organize, and track your tasks with ease. Set priorities, due dates, and mark them as done.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="p-8 rounded-2xl bg-background border border-border hover:border-secondary/50 transition-colors group">
             <div class="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-3">Smart Dashboard</h3>
            <p class="text-text-muted">
              Get a clear overview of your day with our smart dashboard. See upcoming, overdue, and today's tasks at a glance.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="p-8 rounded-2xl bg-background border border-border hover:border-pink-500/50 transition-colors group">
            <div class="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-500 mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold mb-3">Instant Updates</h3>
            <p class="text-text-muted">
              Powered by Vue 3 for lightning-fast interactivity. No page reloads or waiting times.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-24 bg-background border-t border-border">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-6">About Task-Buddy</h2>
        <p class="text-xl text-muted-foreground leading-relaxed">
          Task-Buddy is an open-source education project designed to demonstrate modern web development practices with Vue 3 and Tailwind CSS. We prioritize accessibility (WCAG 2.1 AA) and privacy, ensuring a tool that works for everyone.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.animate-blob {
  animation: blob 7s infinite;
}
.animation-delay-2000 {
  animation-delay: 2s;
}
.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { Eye, MessageCircle } from '@lucide/vue'
import type { AuthMode } from '../data/messaging'

const props = defineProps<{
  mode: AuthMode
}>()

const emit = defineEmits<{
  setMode: [mode: AuthMode]
  authenticated: []
}>()

const copy = computed(() =>
  props.mode === 'login'
    ? {
        heading: 'Welcome Back',
        subheading: 'Sign in to continue',
        submit: 'Sign In',
      }
    : {
        heading: 'Create an Account',
        subheading: 'Join the conversation',
        submit: 'Create Account',
      },
)

const fields = computed(() =>
  props.mode === 'login'
    ? [
        { id: 'email', label: 'Email Address', placeholder: 'name@company.com', type: 'email' },
        { id: 'password', label: 'Password', placeholder: '••••••••', type: 'password', secret: true },
      ]
    : [
        { id: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
        { id: 'email', label: 'Email Address', placeholder: 'name@company.com', type: 'email' },
        { id: 'password', label: 'Password', placeholder: '••••••••', type: 'password', secret: true },
        {
          id: 'confirm-password',
          label: 'Confirm Password',
          placeholder: '••••••••',
          type: 'password',
          secret: true,
        },
      ],
)
</script>

<template>
  <main class="flex min-h-svh items-center justify-center bg-surface px-5 py-8">
    <section
      class="w-full max-w-md rounded-xl border border-line/80 bg-panel px-6 py-7 shadow-[0_16px_60px_rgba(17,27,33,0.10)] sm:px-8"
      aria-labelledby="auth-title"
    >
      <div class="text-center">
        <div class="flex items-center justify-center gap-2 text-brand">
          <span class="grid size-10 place-items-center rounded-full bg-brand text-white">
            <MessageCircle :size="22" stroke-width="2.5" />
          </span>
          <span class="text-xl font-bold">MessagingApp</span>
        </div>

        <h1 id="auth-title" class="mt-8 text-2xl font-bold text-ink">{{ copy.heading }}</h1>
        <p class="mt-2 text-sm text-muted">{{ copy.subheading }}</p>
      </div>

      <div class="mt-7 grid grid-cols-2 rounded-lg bg-surface p-1 text-sm font-semibold">
        <button
          type="button"
          class="rounded-md px-4 py-2.5 transition"
          :class="mode === 'login' ? 'bg-panel text-brand shadow-sm' : 'text-muted hover:text-ink'"
          @click="emit('setMode', 'login')"
        >
          Login
        </button>
        <button
          type="button"
          class="rounded-md px-4 py-2.5 transition"
          :class="mode === 'register' ? 'bg-panel text-brand shadow-sm' : 'text-muted hover:text-ink'"
          @click="emit('setMode', 'register')"
        >
          Register
        </button>
      </div>

      <form class="mt-7 space-y-5" @submit.prevent="emit('authenticated')">
        <label v-for="field in fields" :key="field.id" class="block">
          <span class="text-sm font-semibold text-muted">{{ field.label }}</span>
          <span class="relative mt-2 block">
            <input
              :id="field.id"
              :type="field.type"
              :placeholder="field.placeholder"
              class="h-12 w-full rounded-md border border-line bg-[#f8fafb] px-4 text-sm text-ink outline-none transition placeholder:text-[#97a4aa] focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
              :class="field.secret ? 'pr-11' : ''"
              :autocomplete="field.id"
            />
            <Eye
              v-if="field.secret"
              class="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
              :size="19"
            />
          </span>
        </label>

        <button
          type="submit"
          class="h-12 w-full rounded-md bg-brand text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,92,75,0.18)] transition hover:bg-[#024d40] focus:outline-none focus:ring-4 focus:ring-brand/20"
        >
          {{ copy.submit }}
        </button>
      </form>

      <div class="mt-6 text-center text-sm">
        <button
          v-if="mode === 'login'"
          type="button"
          class="font-semibold text-brand hover:underline"
        >
          Forgot password?
        </button>
        <p v-else class="text-muted">
          Already have an account?
          <button
            type="button"
            class="font-semibold text-brand hover:underline"
            @click="emit('setMode', 'login')"
          >
            Sign In
          </button>
        </p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { Message } from '../data/messaging'

defineProps<{
  message: Message
}>()
</script>

<template>
  <article class="flex justify-start">
    <div
      class="max-w-[78%] rounded-lg rounded-tl-sm border border-line/70 bg-panel px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm sm:max-w-[62%]"
    >
      <p v-if="message.text">{{ message.text }}</p>

      <div class="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-muted/80">
        <span>{{ message.time }}</span>
      </div>
    </div>
  </article>
</template>

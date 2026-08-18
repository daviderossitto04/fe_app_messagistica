<script setup lang="ts">
import { CheckCheck, FileText } from '@lucide/vue'
import type { Message } from '../data/messaging'

defineProps<{
  message: Message
}>()
</script>

<template>
  <article class="flex justify-end">
    <div
      class="max-w-[78%] rounded-lg rounded-tr-sm bg-outgoing px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm sm:max-w-[62%]"
    >
      <div
        v-if="message.attachment"
        class="flex min-w-[240px] items-center gap-3 rounded-md bg-white/45 p-2"
      >
        <span class="grid size-12 shrink-0 place-items-center rounded-md bg-brand text-white">
          <FileText :size="25" />
        </span>
        <span class="min-w-0">
          <span class="block truncate font-semibold">{{ message.attachment.title }}</span>
          <span class="block text-xs font-medium text-muted">{{ message.attachment.meta }}</span>
        </span>
      </div>
      <p v-if="message.text">{{ message.text }}</p>

      <div class="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-muted/80">
        <span>{{ message.time }}</span>
        <CheckCheck
          :size="15"
          :class="message.delivery === 'read' ? 'text-brand' : 'text-muted/70'"
        />
      </div>
    </div>
  </article>
</template>

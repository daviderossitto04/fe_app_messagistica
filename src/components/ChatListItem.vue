<script setup lang="ts">
import type { ChatPreview } from '../data/messaging'

defineProps<{
  chat: ChatPreview
  isActive: boolean
}>()

const emit = defineEmits<{
  select: [id: number]
}>()
</script>

<template>
  <button
    type="button"
    class="flex w-full gap-3 border-b border-line/75 px-4 py-3.5 text-left transition hover:bg-surface"
    :class="isActive ? 'bg-[#eef7f8]' : 'bg-panel'"
    @click="emit('select', chat.id)"
  >
    <span
      class="relative grid size-12 shrink-0 place-items-center rounded-full bg-[#dbe5e8] text-sm font-bold text-brand"
    >
      {{ chat.avatar }}
      <span
        v-if="chat.isOnline"
        class="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-white bg-whatsapp"
      ></span>
    </span>

    <span class="min-w-0 flex-1">
      <span class="flex items-center gap-3">
        <span class="truncate font-semibold text-ink">{{ chat.name }}</span>
        <span
          class="ml-auto shrink-0 text-xs"
          :class="chat.unread ? 'font-bold text-brand' : 'text-muted'"
        >
          {{ chat.time }}
        </span>
      </span>
      <span class="mt-1 flex items-center gap-3">
        <span class="truncate text-sm text-muted">{{ chat.message }}</span>
        <span
          v-if="chat.unread"
          class="ml-auto grid size-5 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-bold text-white"
        >
          {{ chat.unread }}
        </span>
      </span>
    </span>
  </button>
</template>

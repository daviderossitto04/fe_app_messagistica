<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeft,
  CheckCheck,
  FileText,
  MoreVertical,
  Paperclip,
  Search,
  Send,
  Smile,
} from '@lucide/vue'
import type { ChatPreview, Message } from '../data/messaging'

defineProps<{
  activeChat: ChatPreview
  messages: Message[]
}>()

const emit = defineEmits<{
  back: []
}>()

const draft = ref('')

function submitDraft() {
  draft.value = ''
}
</script>

<template>
  <section class="flex h-full min-h-0 flex-1 flex-col bg-surface">
    <header class="flex h-18 shrink-0 items-center gap-3 border-b border-line bg-panel px-4 sm:px-6">
      <button
        type="button"
        class="grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-brand lg:hidden"
        aria-label="Back to chats"
        @click="emit('back')"
      >
        <ArrowLeft :size="21" />
      </button>

      <span
        class="relative grid size-11 shrink-0 place-items-center rounded-full bg-[#dbe5e8] text-sm font-bold text-brand"
      >
        {{ activeChat.avatar }}
        <span
          v-if="activeChat.isOnline"
          class="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-white bg-whatsapp"
        ></span>
      </span>

      <div class="min-w-0">
        <h2 class="truncate font-bold text-ink">{{ activeChat.name }}</h2>
        <p class="truncate text-sm font-medium text-brand">
          {{ activeChat.isOnline ? 'Online' : 'Last seen recently' }}
        </p>
      </div>

      <div class="ml-auto flex items-center gap-1 text-muted">
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full transition hover:bg-surface hover:text-brand"
          aria-label="Search in conversation"
        >
          <Search :size="20" />
        </button>
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full transition hover:bg-surface hover:text-brand"
          aria-label="Conversation menu"
        >
          <MoreVertical :size="20" />
        </button>
      </div>
    </header>

    <div
      class="min-h-0 flex-1 overflow-y-auto px-4 py-6 [background-image:radial-gradient(rgba(84,101,111,0.14)_1px,transparent_1px)] [background-size:18px_18px] sm:px-8"
    >
      <div class="mx-auto flex max-w-4xl flex-col gap-3">
        <div class="self-center rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-muted shadow-sm">
          Today
        </div>

        <article
          v-for="message in messages"
          :key="message.id"
          class="flex"
          :class="message.direction === 'outgoing' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[78%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed shadow-sm sm:max-w-[62%]"
            :class="
              message.direction === 'outgoing'
                ? 'rounded-tr-sm bg-outgoing text-ink'
                : 'rounded-tl-sm border border-line/70 bg-panel text-ink'
            "
          >
            <div v-if="message.attachment" class="flex min-w-[240px] items-center gap-3 rounded-md bg-white/45 p-2">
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
                v-if="message.direction === 'outgoing'"
                :size="15"
                :class="message.delivery === 'read' ? 'text-brand' : 'text-muted/70'"
              />
            </div>
          </div>
        </article>
      </div>
    </div>

    <form
      class="flex shrink-0 items-center gap-2 border-t border-line bg-[#eef3f4] px-3 py-3 sm:px-5"
      @submit.prevent="submitDraft"
    >
      <div class="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-panel px-3 py-2.5 shadow-sm">
        <button
          type="button"
          class="grid size-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-brand"
          aria-label="Choose emoji"
        >
          <Smile :size="21" />
        </button>
        <button
          type="button"
          class="grid size-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-brand"
          aria-label="Attach file"
        >
          <Paperclip :size="21" />
        </button>
        <input
          v-model="draft"
          type="text"
          placeholder="Type a message"
          class="h-9 min-w-0 flex-1 bg-transparent px-2 text-sm text-ink outline-none placeholder:text-muted/80"
        />
      </div>

      <button
        type="submit"
        class="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_10px_22px_rgba(0,92,75,0.22)] transition hover:bg-[#024d40] focus:outline-none focus:ring-4 focus:ring-brand/20"
        aria-label="Send message"
      >
        <Send :size="20" />
      </button>
    </form>
  </section>
</template>

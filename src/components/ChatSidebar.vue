<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  MessageCircle,
  MoreVertical,
  PenLine,
  Phone,
  Search,
  Settings,
  UsersRound,
} from '@lucide/vue'
import type { ChatPreview, NavItem } from '../data/messaging'

const props = defineProps<{
  chats: ChatPreview[]
  activeChatId: number
}>()

const emit = defineEmits<{
  selectChat: [id: number]
}>()

const filters = ['All', 'Unread', 'Groups'] as const
type ChatFilter = (typeof filters)[number]

const searchTerm = ref('')
const activeFilter = ref<ChatFilter>('All')
const navItems: NavItem[] = ['Chats', 'Contacts', 'Calls', 'Settings']

const visibleChats = computed(() => {
  const query = searchTerm.value.trim().toLowerCase()

  return props.chats.filter((chat) => {
    const matchesQuery =
      !query ||
      chat.name.toLowerCase().includes(query) ||
      chat.message.toLowerCase().includes(query)
    const matchesFilter =
      activeFilter.value === 'All' ||
      (activeFilter.value === 'Unread' && chat.unread > 0) ||
      (activeFilter.value === 'Groups' && chat.isGroup)

    return matchesQuery && matchesFilter
  })
})

const navIcon = {
  Chats: MessageCircle,
  Contacts: UsersRound,
  Calls: Phone,
  Settings,
}
</script>

<template>
  <aside class="flex h-full min-h-0 w-full flex-col border-r border-line bg-panel lg:max-w-[420px]">
    <header class="flex h-18 shrink-0 items-center gap-3 border-b border-line px-5">
      <div
        class="grid size-11 shrink-0 place-items-center rounded-full bg-[#d7f5ea] text-sm font-bold text-brand"
      >
        DR
      </div>
      <h1 class="text-xl font-bold text-brand">Chats</h1>
      <div class="ml-auto flex items-center gap-1 text-muted">
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full transition hover:bg-surface hover:text-brand"
          aria-label="Create new chat"
        >
          <PenLine :size="20" />
        </button>
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full transition hover:bg-surface hover:text-brand"
          aria-label="Open menu"
        >
          <MoreVertical :size="20" />
        </button>
      </div>
    </header>

    <section class="shrink-0 border-b border-line bg-panel px-4 py-4">
      <label class="relative block">
        <Search
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          :size="18"
        />
        <input
          v-model="searchTerm"
          type="search"
          placeholder="Search or start a new chat"
          class="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted/75 focus:border-brand/30 focus:bg-white focus:ring-4 focus:ring-brand/10"
        />
      </label>

      <div class="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button
          v-for="filter in filters"
          :key="filter"
          type="button"
          class="shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="
            activeFilter === filter
              ? 'bg-whatsapp/25 text-brand'
              : 'bg-surface text-muted hover:text-ink'
          "
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
    </section>

    <div class="min-h-0 flex-1 overflow-y-auto">
      <button
        v-for="chat in visibleChats"
        :key="chat.id"
        type="button"
        class="flex w-full gap-3 border-b border-line/75 px-4 py-3.5 text-left transition hover:bg-surface"
        :class="chat.id === activeChatId ? 'bg-[#eef7f8]' : 'bg-panel'"
        @click="emit('selectChat', chat.id)"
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
    </div>

    <nav class="grid h-16 shrink-0 grid-cols-4 border-t border-line bg-panel px-2 text-muted">
      <button
        v-for="item in navItems"
        :key="item"
        type="button"
        class="relative flex flex-col items-center justify-center gap-1 rounded-md text-xs font-semibold transition hover:text-brand"
        :class="item === 'Chats' ? 'text-brand' : ''"
        :aria-label="item"
      >
        <component :is="navIcon[item]" :size="20" />
        <span>{{ item }}</span>
        <span
          v-if="item === 'Chats'"
          class="absolute bottom-1.5 h-1 w-8 rounded-full bg-brand"
        ></span>
      </button>
    </nav>
  </aside>
</template>

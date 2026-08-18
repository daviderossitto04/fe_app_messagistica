<script setup lang="ts">
import { computed, ref } from 'vue'
import AuthPanel from './components/AuthPanel.vue'
import ChatSidebar from './components/ChatSidebar.vue'
import ChatWindow from './components/ChatWindow.vue'
import { chatPreviews, messages, type AuthMode } from './data/messaging'

const authMode = ref<AuthMode>('login')
const isAuthenticated = ref(false)
const activeChatId = ref(chatPreviews[0].id)
const isMobileChatOpen = ref(false)

const activeChat = computed(
  () => chatPreviews.find((chat) => chat.id === activeChatId.value) ?? chatPreviews[0],
)

function selectChat(id: number) {
  activeChatId.value = id
  isMobileChatOpen.value = true
}
</script>

<template>
  <AuthPanel
    v-if="!isAuthenticated"
    :mode="authMode"
    @set-mode="authMode = $event"
    @authenticated="isAuthenticated = true"
  />

  <main v-else class="h-svh overflow-hidden bg-surface text-ink">
    <div class="mx-auto flex h-full max-w-[1600px] border-x border-line bg-panel shadow-sm">
      <div class="h-full w-full lg:flex lg:w-[34%]" :class="isMobileChatOpen ? 'hidden' : 'flex'">
        <ChatSidebar
          :chats="chatPreviews"
          :active-chat-id="activeChatId"
          @select-chat="selectChat"
        />
      </div>

      <div class="h-full w-full lg:flex lg:w-[66%]" :class="isMobileChatOpen ? 'flex' : 'hidden'">
        <ChatWindow
          :active-chat="activeChat"
          :messages="messages"
          @back="isMobileChatOpen = false"
        />
      </div>
    </div>
  </main>
</template>

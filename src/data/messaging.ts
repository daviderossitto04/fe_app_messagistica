export type AuthMode = 'login' | 'register'

export type NavItem = 'Chats' | 'Contacts' | 'Calls' | 'Settings'

export type DeliveryState = 'sent' | 'delivered' | 'read'

export interface ChatPreview {
  id: number
  name: string
  avatar: string
  message: string
  time: string
  unread: number
  isOnline: boolean
  isGroup?: boolean
  active?: boolean
}

export interface Attachment {
  title: string
  meta: string
}

export interface Message {
  id: number
  direction: 'incoming' | 'outgoing'
  text?: string
  time: string
  delivery?: DeliveryState
  attachment?: Attachment
}

export const chatPreviews: ChatPreview[] = [
  {
    id: 1,
    name: 'Marcus Johnson',
    avatar: 'MJ',
    message: 'Can you review the latest prototype before our sync?',
    time: '10:42 AM',
    unread: 3,
    isOnline: true,
    active: true,
  },
  {
    id: 2,
    name: 'Elena Rodriguez',
    avatar: 'ER',
    message: 'The campaign assets are ready for final approval.',
    time: '9:18 AM',
    unread: 0,
    isOnline: true,
  },
  {
    id: 3,
    name: 'Product Squad',
    avatar: 'PS',
    message: 'Nora: I updated the release checklist.',
    time: 'Yesterday',
    unread: 0,
    isOnline: false,
    isGroup: true,
  },
  {
    id: 4,
    name: 'Priya Shah',
    avatar: 'PS',
    message: 'Thanks, I will send a cleaner version tonight.',
    time: 'Yesterday',
    unread: 1,
    isOnline: false,
  },
  {
    id: 5,
    name: 'Design Review',
    avatar: 'DR',
    message: 'Meeting notes and decisions are now in the drive.',
    time: 'Monday',
    unread: 0,
    isOnline: false,
    isGroup: true,
  },
  {
    id: 6,
    name: 'Alex Morgan',
    avatar: 'AM',
    message: 'Let me know when the QA window opens.',
    time: 'Monday',
    unread: 0,
    isOnline: true,
  },
]

export const messages: Message[] = [
  {
    id: 1,
    direction: 'incoming',
    text: 'Morning! I walked through the mobile flow and left a few notes on the onboarding step.',
    time: '10:28 AM',
  },
  {
    id: 2,
    direction: 'outgoing',
    text: 'Perfect. I am tightening the auth cards now and then I will move into the chat state.',
    time: '10:31 AM',
    delivery: 'read',
  },
  {
    id: 3,
    direction: 'incoming',
    text: 'Great. Can you also make sure the sidebar keeps unread conversations easy to scan?',
    time: '10:36 AM',
  },
  {
    id: 4,
    direction: 'outgoing',
    attachment: {
      title: 'Q3_Report_Draft_v2.pdf',
      meta: '2.4 MB - PDF',
    },
    time: '10:39 AM',
    delivery: 'delivered',
  },
  {
    id: 5,
    direction: 'outgoing',
    text: 'Done. I added strong unread timestamps, badges, and kept the active chat calmer so it does not fight the list.',
    time: '10:42 AM',
    delivery: 'read',
  },
]

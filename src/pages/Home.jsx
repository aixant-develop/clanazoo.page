import React, { useState } from 'react'
import ChatList from '../components/ChatList'
import ChatBubble from '../components/ChatBubble'
import ChatComposer from '../components/ChatComposer'
import { useTranslation } from 'react-i18next'
import * as api from '../services/api'

export default function Home() {
  const { t } = useTranslation()
  const [chats, setChats] = useState(api.seedChats())
  const [active, setActive] = useState(chats[0] ?? null)

  const handleSelect = (item) => setActive(item)
  const handleSubmit = (text) => {
    const newItem = api.createChatFromText(text)
    setChats((prev) => [newItem, ...prev])
    setActive(newItem)
  }

  return (
    <div className="grid md:grid-cols-[320px,1fr] gap-0 md:gap-6 items-start">
      <div className="hidden md:block">
        <ChatList items={chats} onSelect={handleSelect} />
      </div>

      <section className="w-full">
        <div className="mx-auto max-w-3x1">
          <button
            className="md:hidden w-full mb-3 inline-flex items-center justify-center rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-medium px-4 py-3"
            onClick={() => setActive(null)}
          >
            {t('new_chat')}
          </button>

          <ChatBubble>
            <p className="text-xl md:text-2xl leading-relaxed">{t('greeting_example')}</p>
          </ChatBubble>

          <ChatComposer onSubmit={handleSubmit} />
        </div>
      </section>
    </div>
  )
}

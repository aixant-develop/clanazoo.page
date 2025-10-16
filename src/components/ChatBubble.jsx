import React from 'react'

export default function ChatBubble({ children }) {
  return (
    <div className="rounded-2xl border bg-white shadow-sm p-4 md:p-6">
      {children}
    </div>
  )
}

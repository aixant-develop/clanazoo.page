import React from 'react'
import { MoreHorizontal } from 'lucide-react'

export default function ChatList({ items = [], onSelect }) {
  return (
    <aside className="w-full md:w-80 border-r bg-white rounded-xl md:rounded-xl p-2 md:p-3">
      <button
        className="w-full mb-3 inline-flex items-center justify-center rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-medium px-4 py-3"
        onClick={() => onSelect(null)}
      >
        + Nuevo chat
      </button>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <button
              onClick={() => onSelect(it)}
              className="group w-full text-left px-3 py-3 rounded-lg hover:bg-neutral-50 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="font-medium truncate">{it.title}</p>
                {it.subtitle && <p className="text-sm text-neutral-500 truncate">{it.subtitle}</p>}
              </div>
              <MoreHorizontal className="size-4 text-neutral-400 opacity-0 group-hover:opacity-100" />
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}

import React, { useState } from 'react'
import { Mic } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function ChatComposer({ value, onChange, onSubmit }) {
  const [text, setText] = useState(value ?? '')
  const { t } = useTranslation()

  const submit = (e) => {
    e.preventDefault()
    onSubmit?.(text)
    setText('')
  }

  return (
    <form onSubmit={submit} className="mt-4 flex items-end gap-2">
      <label className="relative flex-1">
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); onChange?.(e.target.value) }}
          placeholder={t('placeholder')}
          rows={3}
          className="w-full resize-none rounded-xl border px-4 py-3 pr-12 shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
        />
        <span className="absolute right-3 bottom-3 text-brand-600">
          <Mic className="size-5" aria-hidden="true" />
        </span>
      </label>
      <button
        type="submit"
        className="rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-medium px-4 py-3"
      >
        ➤
      </button>
    </form>
  )
}

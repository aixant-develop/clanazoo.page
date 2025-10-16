import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Languages } from 'lucide-react'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-extrabold text-3xl text-brand-600">
      <div className="flex h-16 shrink-0 items-center">
        <img src="logo.png" className="w-44" />
      </div>
    </Link>
  )
}

export default function Header() {
  const { i18n, t } = useTranslation()
  const current = i18n.language

  const toggle = () => {
    i18n.changeLanguage(current === 'es' ? 'en' : 'es')
  }

  return (
    <header className="sticky top-0 bg-white/90 backdrop-blur border-b z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
          <Link to="#register" className="hidden md:inline text-sm text-neutral-700 hover:text-black">{t('register')}</Link>
          <Link to="#signin" className="hidden md:inline text-sm text-neutral-700 hover:text-black">{t('signin')}</Link>
          <button onClick={toggle} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm hover:bg-neutral-50">
            <Languages className="size-4" aria-hidden="true" />
            <span>{t('lang')}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

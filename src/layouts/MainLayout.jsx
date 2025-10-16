import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import Header from '../partials/Header'
import { useTranslation } from 'react-i18next'

export default function MainLayout() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-4">
        <Outlet />
      </main>
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-wrap gap-6 justify-center md:justify-end text-sm text-neutral-600">
          <Link to="#about" className="hover:text-black">{t('nav_about')}</Link>
          <Link to="#contact" className="hover:text-black">{t('nav_contact')}</Link>
          <Link to="#terms" className="hover:text-black">{t('nav_terms')}</Link>
        </div>
      </footer>
    </div>
  )
}

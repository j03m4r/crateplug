'use client'
import React, { useState, useEffect } from 'react'
import { useGithubRelease } from './useGithubRelease'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'releases', label: 'Releases' },
  { id: 'contact', label: 'Contact' },
]

export default function BottomNav() {
  const [active, setActive] = useState('about')
  const { exeUrl } = useGithubRelease();

  useEffect(() => {
    const handleScroll = () => {
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            setActive(section.id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-navy-line/25 backdrop-blur-xl rounded-xl px-2 py-2 shadow-lg">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className={`px-4 py-4 rounded-xl font-medium border border-transparent transition-all duration-200 cursor-pointer whitespace-nowrap ${active === section.id
            ? 'bg-navy-line text-white'
            : 'text-white/70 hover:text-white hover:border-navy-line/50'
            }`}
        >
          {section.label}
        </button>
      ))}
      <a
        href={exeUrl ?? 'https://github.com/becksosa/crateplug/releases/latest'}
        download={exeUrl ? true : undefined}
        target={exeUrl ? undefined : '_blank'}
        rel={exeUrl ? undefined : 'noopener noreferrer'}
        className="ml-1 px-5 py-5 rounded-xl font-medium bg-red-line text-white hover:bg-red-line/80 transition-all duration-200 whitespace-nowrap"
      >
        Download ↓
      </a>
    </nav>
  )
}

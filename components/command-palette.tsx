'use client'

import { Command } from 'cmdk'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowDownToLine, Copy, Github, Hash, Languages, MessageCircle } from 'lucide-react'
import { SECTION_IDS, profile } from '@/lib/data'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/en'

export default function CommandPalette({
  open,
  onOpenChange,
  dict,
  locale,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  dict: Dictionary
  locale: Locale
}) {
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  const p = dict.home.palette

  const run = (fn: () => void) => {
    fn()
    onOpenChange(false)
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label={p.placeholder}
      overlayClassName="palette-overlay"
      contentClassName="palette"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <Command.Input placeholder={p.placeholder} className="palette-input" />
      <Command.List className="palette-list">
        <Command.Empty className="palette-empty">{p.empty}</Command.Empty>
        <Command.Group heading={p.sections}>
          {SECTION_IDS.map((id) => (
            <Command.Item
              key={id}
              value={`${dict.ui.nav[id]} ${id}`}
              onSelect={() => run(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))}
            >
              <Hash size={15} aria-hidden="true" />
              {dict.ui.nav[id]}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={p.actions}>
          <Command.Item
            value={`${p.copyEmail} email`}
            onSelect={() => {
              navigator.clipboard?.writeText(profile.email).then(() => {
                setCopied(true)
                window.setTimeout(() => setCopied(false), 1600)
              })
            }}
          >
            <Copy size={15} aria-hidden="true" />
            {copied ? p.copied : p.copyEmail}
          </Command.Item>
          <Command.Item value={`${p.whatsapp} whatsapp`} onSelect={() => run(() => window.open(profile.whatsapp, '_blank', 'noopener'))}>
            <MessageCircle size={15} aria-hidden="true" />
            {p.whatsapp}
          </Command.Item>
          <Command.Item value={`${p.github} github`} onSelect={() => run(() => window.open(profile.github, '_blank', 'noopener'))}>
            <Github size={15} aria-hidden="true" />
            {p.github}
          </Command.Item>
          <Command.Item value={`${p.printCv} pdf cv`} onSelect={() => run(() => window.setTimeout(() => window.print(), 150))}>
            <ArrowDownToLine size={15} aria-hidden="true" />
            {p.printCv}
          </Command.Item>
          <Command.Item value={`${p.switchLang} language`} onSelect={() => run(() => router.push(locale === 'ar' ? '/en' : '/ar'))}>
            <Languages size={15} aria-hidden="true" />
            {p.switchLang}
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}
